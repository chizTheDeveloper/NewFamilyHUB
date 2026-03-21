import os
from flask import Blueprint, jsonify, request, current_app
from flask_cors import cross_origin
from werkzeug.utils import secure_filename
from ..models import db, Admin, Event, Newsletter, Nugget, PageContent
from ..extensions import bucket, limiter
from ..firestore_service import firestore_service
from datetime import datetime
import json

admin_bp = Blueprint('admin_api', __name__, url_prefix='/api/admin')

def save_file(file, subfolder=''):
    """
    Saves a file to Firebase Storage if available, otherwise local filesystem.
    Returns the public URL path.
    """
    if not file:
        return ''
    
    filename = secure_filename(file.filename)
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore and bucket:
        try:
            # Upload to Firebase Storage
            blob_path = f"{subfolder + '/' if subfolder else ''}{filename}"
            blob = bucket.blob(blob_path)
            blob.upload_from_file(file, content_type=file.content_type)
            blob.make_public()
            return blob.public_url
        except Exception as e:
            print(f"DEBUG: Firebase Storage upload failed: {e}. Falling back to local.")
            # If upload fails (e.g. bucket 404), continue to local fallback
    
    # Fallback to local (ephemeral storage)
    # In Cloud Run, we should use /tmp for writes
    base_dir = "/tmp/fhub/uploads"
    if subfolder:
        base_dir = os.path.join(base_dir, subfolder)
    
    try:
        os.makedirs(base_dir, exist_ok=True)
        file_path = os.path.join(base_dir, filename)
        file.save(file_path)
        print(f"DEBUG: Saved file locally to {file_path} (EPHEMERAL)")
        return f'/assets/uploads/{subfolder + "/" if subfolder else ""}{filename}'
    except Exception as e:
        print(f"DEBUG: Local save failed: {e}. Returning relative path anyway.")
        return f'/assets/uploads/{subfolder + "/" if subfolder else ""}{filename}'

@admin_bp.route('/login', methods=['POST'])
@limiter.limit("5 per minute")
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    # Enforce specific credentials requested by user
    if username == "FHUBadmin" and password == "FamilyofGod":
        return jsonify({
            'message': 'Login successful',
            'token': 'fhub-authenticated-jwt-2026',
            'user': {'username': 'FHUBadmin'}
        }), 200
    
    return jsonify({'error': 'Invalid username or password'}), 401

@admin_bp.route('/stats', methods=['GET'])
def get_stats():
    """Get dashboard statistics"""
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        
        if use_firestore:
            # Firestore count is more expensive but we can use stream for now or just mock if needed
            # For stats, we'll try to get counts if possible
            total_events = len(list(firestore_service.get_all('events')))
            total_nuggets = len(list(firestore_service.get_all('nuggets')))
            total_resources = len(list(firestore_service.get_all('newsletters')))
        else:
            total_events = Event.query.count()
            total_nuggets = Nugget.query.count()
            total_resources = Newsletter.query.count()
            
        total_donations = 4500 # Mock

        return jsonify({
            'total_events': total_events,
            'total_resources': total_resources,
            'total_donations': total_donations,
            'total_blogs': total_nuggets
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# --- Event Management ---

@admin_bp.route('/events', methods=['GET'])
def list_events():
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        docs = firestore_service.get_all('events', order_by='event_date', descending=True)
        events_data = []
        for doc in docs:
            e = doc.to_dict()
            event_date = e.get('event_date')
            if isinstance(event_date, str):
                event_date = datetime.fromisoformat(event_date)
            
            events_data.append({
                'id': doc.id,
                'title': e.get('title'),
                'date': event_date.strftime('%Y-%m-%d'),
                'category': e.get('category'),
                'content': e.get('content'),
                'image': e.get('image'),
                'image_url': e.get('image_url'),
                'event_image_urls': e.get('event_image_urls')
            })
    else:
        events = Event.query.order_by(Event.event_date.desc()).all()
        events_data = [{
            'id': e.id,
            'title': e.title,
            'date': e.event_date.strftime('%Y-%m-%d'),
            'category': e.category,
            'content': e.content,
            'image': e.image,
            'image_url': e.image_url,
            'event_image_urls': e.event_image_urls
        } for e in events]
    return jsonify(events_data)

@admin_bp.route('/events', methods=['POST'])
def create_event():
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    try:
        # Use request.form for text fields and request.files for uploads
        title = request.form.get('title')
        content = request.form.get('content')
        date_str = request.form.get('event_date')
        
        # Ensure category is treated as integer
        category_raw = request.form.get('category', '0')
        try:
            category = int(category_raw)
        except (ValueError, TypeError):
            category = 0
            
        image_file = request.files.get('image_file')
        
        # Save file if uploaded
        saved_path = save_file(image_file, 'events')
        image_url = request.form.get('image_url', '')

        def parse_date(d_str):
            if not d_str:
                return datetime.now()
            # Common formats including those from HTML date inputs
            for fmt in ('%Y-%m-%d', '%H:%M', '%Y-%m-%dT%H:%M:%S', '%Y-%m-%dT%H:%M:%S.%f'):
                try:
                    return datetime.strptime(d_str, fmt)
                except ValueError:
                    continue
            try:
                # Try ISO format as fallback
                return datetime.fromisoformat(d_str.replace('Z', '+00:00'))
            except:
                print(f"DEBUG: Failed to parse date string: {d_str}, using now()")
                return datetime.now()

        event_date = parse_date(date_str)

        # Handle multiple gallery images
        gallery_files = request.files.getlist('gallery_images')
        gallery_image_urls = []
        
        if gallery_files:
            for file in gallery_files:
                path = save_file(file, 'gallery')
                if path:
                    gallery_image_urls.append(path)

        if use_firestore:
            event_data = {
                'title': title,
                'event_date': event_date.isoformat(),
                'content': content,
                'image': saved_path if saved_path else image_url,
                'image_url': saved_path if saved_path else image_url,
                'category': category,
                'event_category': category,
                'event_image_urls': gallery_image_urls
            }
            doc_id = firestore_service.add_document('events', event_data)
            return jsonify({'message': 'Event created successfully', 'id': doc_id}), 201

        # SQL Fallback
        new_event = Event(
            title=title,
            event_date=event_date,
            content=content,
            image=saved_path if saved_path else image_url, # Storing path in 'image' column usually
            image_url=saved_path if saved_path else image_url, # Storing in both for compatibility
            category=category,
            event_category=category, # Ensure this matches for gallery filtering
            event_image_urls=gallery_image_urls
        )
        
        db.session.add(new_event)
        db.session.commit()
        return jsonify({'message': 'Event created successfully', 'id': new_event.id}), 201

    except Exception as e:
        import traceback
        traceback.print_exc()
        if not use_firestore:
            db.session.rollback()
        
        error_msg = f"Error creating event: {str(e)}"
        print(f"DEBUG: {error_msg}")
        with open("backend_error.log", "a") as f:
            f.write(f"\nFatal Event Creation Error: {str(e)}")
            
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/events/<string:id>', methods=['DELETE'])
def delete_event(id):
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        firestore_service.delete_document('events', id)
        return jsonify({'message': 'Event deleted successfully'})

    event = Event.query.get(id)
    if not event:
        return jsonify({'error': 'Event not found'}), 404
        
    db.session.delete(event)
    db.session.commit()
    return jsonify({'message': 'Event deleted successfully'})

@admin_bp.route('/events/<string:id>', methods=['PUT'])
def update_event(id):
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        title = request.form.get('title')
        content = request.form.get('content')
        date_str = request.form.get('event_date')
        category = request.form.get('category')
        
        image_file = request.files.get('image_file')
        saved_path = None
        if image_file:
            saved_path = save_file(image_file, 'events')

        gallery_files = request.files.getlist('gallery_images')
        new_gallery_urls = []
        if gallery_files:
            for file in gallery_files:
                path = save_file(file, 'gallery')
                if path:
                    new_gallery_urls.append(path)

        remove_images = request.form.getlist('remove_gallery_images')

        if use_firestore:
            doc = firestore_service.get_document('events', id)
            if not doc.exists:
                return jsonify({'error': 'Event not found'}), 404
            
            event_data = doc.to_dict()
            if title: event_data['title'] = title
            if content: event_data['content'] = content
            if date_str: event_data['event_date'] = date_str
            if category:
                event_data['category'] = int(category)
                event_data['event_category'] = int(category)
            
            if saved_path:
                event_data['image'] = saved_path
                event_data['image_url'] = saved_path
            
            # Update Gallery
            current_gallery = event_data.get('event_image_urls', [])
            if new_gallery_urls:
                current_gallery.extend(new_gallery_urls)
            if remove_images:
                current_gallery = [img for img in current_gallery if img not in remove_images]
            event_data['event_image_urls'] = current_gallery

            firestore_service.update_document('events', id, event_data)
            return jsonify({'message': 'Event updated successfully'})

        # SQL Case
        event = Event.query.get(int(id))
        if not event:
            return jsonify({'error': 'Event not found'}), 404

        if title: event.title = title
        if content: event.content = content
        if date_str: event.event_date = datetime.strptime(date_str, '%Y-%m-%d')
        if category: 
            event.category = int(category)
            event.event_category = int(category)

        if saved_path:
            event.image = saved_path
            event.image_url = saved_path
        
        if new_gallery_urls:
            current_images = list(event.event_image_urls) if event.event_image_urls else []
            current_images.extend(new_gallery_urls)
            event.event_image_urls = current_images

        if remove_images and event.event_image_urls:
             updated_images = [img for img in event.event_image_urls if img not in remove_images]
             event.event_image_urls = updated_images

        db.session.commit()
        return jsonify({'message': 'Event updated successfully'})
    except Exception as e:
        if not use_firestore:
            db.session.rollback()
        return jsonify({'error': str(e)}), 500


# --- Blog (Nuggets) Management ---

@admin_bp.route('/blogs', methods=['GET'])
def list_blogs():
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        docs = firestore_service.get_all('nuggets', order_by='created_at', descending=True)
        blogs_data = [{
            'id': doc.id,
            'title': b.get('title'),
            'content': b.get('content')
        } for doc in docs for b in [doc.to_dict()]]
    else:
        blogs = Nugget.query.order_by(Nugget.id.desc()).all()
        blogs_data = [{
            'id': b.id,
            'title': b.title,
            'content': b.content
        } for b in blogs]
    return jsonify(blogs_data)

@admin_bp.route('/blogs', methods=['POST'])
def create_blog():
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        title = request.form.get('title')
        content = request.form.get('content')
        image_file = request.files.get('image_file')
        
        saved_path = save_file(image_file, 'blogs')
        image_url = request.form.get('image_url', '')

        if use_firestore:
            blog_data = {
                'title': title,
                'content': content,
                'image': saved_path if saved_path else image_url,
                'image_url': saved_path if saved_path else image_url,
                'created_at': datetime.utcnow().isoformat()
            }
            doc_id = firestore_service.add_document('nuggets', blog_data)
            return jsonify({'message': 'Blog post created', 'id': doc_id}), 201

        new_blog = Nugget(
            title=title,
            content=content,
            image=saved_path if saved_path else image_url,
            image_url=saved_path if saved_path else image_url
        )
        db.session.add(new_blog)
        db.session.commit()
        return jsonify({'message': 'Blog post created', 'id': new_blog.id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/blogs/<string:id>', methods=['DELETE'])
def delete_blog(id):
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        firestore_service.delete_document('nuggets', id)
        return jsonify({'message': 'Blog deleted'})

    blog = Nugget.query.get(int(id))
    if not blog:
        return jsonify({'error': 'Blog not found'}), 404
    db.session.delete(blog)
    db.session.commit()
    return jsonify({'message': 'Blog deleted'})

@admin_bp.route('/blogs/<string:id>', methods=['PUT'])
def update_blog(id):
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        title = request.form.get('title')
        content = request.form.get('content')
        image_file = request.files.get('image_file')
        
        saved_path = None
        if image_file:
            saved_path = save_file(image_file, 'blogs')

        if use_firestore:
            doc = firestore_service.get_document('nuggets', id)
            if not doc.exists:
                return jsonify({'error': 'Blog not found'}), 404
            
            blog_data = doc.to_dict()
            if title: blog_data['title'] = title
            if content: blog_data['content'] = content
            if saved_path:
                blog_data['image'] = saved_path
                blog_data['image_url'] = saved_path
            
            firestore_service.update_document('nuggets', id, blog_data)
            return jsonify({'message': 'Blog updated successfully'})

        blog = Nugget.query.get(int(id))
        if not blog:
            return jsonify({'error': 'Blog not found'}), 404

        if title: blog.title = title
        if content: blog.content = content

        if saved_path:
            blog.image = saved_path
            blog.image_url = saved_path
            
        db.session.commit()
        return jsonify({'message': 'Blog updated successfully'})
    except Exception as e:
        if not use_firestore:
            db.session.rollback()
        return jsonify({'error': str(e)}), 500

# --- Newsletter Management ---

@admin_bp.route('/newsletters', methods=['GET'])
def list_newsletters():
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    data = []
    if use_firestore:
        docs = firestore_service.get_all('newsletters', order_by='edition', descending=True)
        for doc in docs:
            n = doc.to_dict()
            data.append({
                'id': doc.id,
                'title': n.get('title') or 'Untitled',
                'edition': n.get('edition'),
                'file_type': n.get('file_type', 'pdf')
            })
    else:
        newsletters = Newsletter.query.order_by(Newsletter.edition.desc()).all()
        for n in newsletters:
            data.append({
                'id': n.id,
                'title': n.title or 'Untitled',
                'edition': n.edition,
                'file_type': n.file_type.value if n.file_type else 'pdf'
            })
    return jsonify(data)

@admin_bp.route('/newsletters', methods=['POST'])
def create_newsletter():
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        title = request.form.get('title')
        edition = request.form.get('edition')
        description = request.form.get('description')
        file_type = request.form.get('file_type', 'pdf')
        
        file = request.files.get('file')
        
        saved_path = save_file(file, 'newsletters')
        # If user provides URL manually as fallback
        external_url = request.form.get('image_url', '')
        
        final_path = saved_path if saved_path else external_url

        if use_firestore:
            nl_data = {
                'title': title,
                'edition': edition,
                'description': description,
                'image': final_path,
                'image_url': final_path,
                'file_type': file_type,
                'created_at': datetime.utcnow()
            }
            doc_id = firestore_service.add_document('newsletters', nl_data)
            return jsonify({'message': 'Newsletter created', 'id': doc_id}), 201

        new_nl = Newsletter(
            title=title,
            edition=edition,
            description=description,
            image=final_path, 
            image_url=final_path, 
            file_type=file_type 
        )
        
        db.session.add(new_nl)
        db.session.commit()
        return jsonify({'message': 'Newsletter created', 'id': new_nl.id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/newsletters/<string:id>', methods=['DELETE'])
def delete_newsletter(id):
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        firestore_service.delete_document('newsletters', id)
        return jsonify({'message': 'Newsletter deleted'})

    nl = Newsletter.query.get(int(id))
    if not nl:
        return jsonify({'error': 'Newsletter not found'}), 404
    db.session.delete(nl)
    db.session.commit()
    return jsonify({'message': 'Newsletter deleted'})

# --- Page Content Management ---

@admin_bp.route('/pages/<string:page_name>', methods=['GET'])
def get_page_content(page_name):
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        docs = firestore_service.get_all('page_content')
        for doc in docs:
            data = doc.to_dict()
            if data.get('page_name') == page_name:
                return jsonify({
                    'id': doc.id,
                    'page_name': data.get('page_name'),
                    'title': data.get('title'),
                    'content': data.get('content'),
                    'attachments': data.get('attachments', []),
                    'structured_data': data.get('structured_data', [])
                })
        return jsonify({'error': 'Page not found'}), 404

    page = PageContent.query.filter_by(page_name=page_name).first()
    if not page:
        return jsonify({'error': 'Page not found'}), 404
        
    return jsonify({
        'page_name': page.page_name,
        'title': page.title,
        'content': page.content,
        'attachments': page.attachments or [],
        'structured_data': page.structured_data or []
    })

@admin_bp.route('/pages/<string:page_name>', methods=['POST'])
def update_page_content(page_name):
    try:
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        title = request.form.get('title')
        content = request.form.get('content')
        attachments_data_str = request.form.get('attachments_data')
        structured_data_str = request.form.get('structured_data')
        remove_urls = request.form.getlist('remove_attachments')
        files = request.files.getlist('attachments')

        if use_firestore:
            # Find document ID
            doc_id = None
            page_data = {}
            docs = firestore_service.get_all('page_content')
            for doc in docs:
                if doc.to_dict().get('page_name') == page_name:
                    doc_id = doc.id
                    page_data = doc.to_dict()
                    break
            
            if not doc_id:
                # Create if not exists
                page_data = {
                    'page_name': page_name,
                    'title': title or '',
                    'content': content or '',
                    'attachments': [],
                    'structured_data': [],
                    'updated_at': datetime.utcnow()
                }
                doc_id = firestore_service.add_document('page_content', page_data)
            
            if title: page_data['title'] = title
            if content: page_data['content'] = content
            
            current_attachments = page_data.get('attachments', [])
            
            # Metadata update
            if attachments_data_str:
                try:
                    updated_metadata = json.loads(attachments_data_str)
                    meta_map = {item['url']: item for item in updated_metadata}
                    for att in current_attachments:
                        if att['url'] in meta_map:
                            att['name'] = meta_map[att['url']].get('name', att['name'])
                            att['description'] = meta_map[att['url']].get('description', att.get('description', ''))
                except: pass

            # File uploads
            if files:
                for file in files:
                    path = save_file(file, 'resources')
                    if path:
                        current_attachments.append({
                            'name': file.filename,
                            'url': path,
                            'type': 'file',
                            'description': ''
                        })
            
            # Removal
            if remove_urls:
                current_attachments = [att for att in current_attachments if att['url'] not in remove_urls]
            
            page_data['attachments'] = current_attachments
            
            if structured_data_str:
                try: page_data['structured_data'] = json.loads(structured_data_str)
                except: pass

            page_data['updated_at'] = datetime.utcnow()
            firestore_service.update_document('page_content', doc_id, page_data)
            return jsonify({'message': 'Page updated successfully', 'page': page_data})

        # SQL Case
        page = PageContent.query.filter_by(page_name=page_name).first()
        if not page:
            page = PageContent(page_name=page_name)
            db.session.add(page)
        
        if title: page.title = title
        if content: page.content = content
        
        current_attachments = list(page.attachments) if page.attachments else []
        if attachments_data_str:
            try:
                updated_metadata = json.loads(attachments_data_str)
                meta_map = {item['url']: item for item in updated_metadata}
                for att in current_attachments:
                    if att['url'] in meta_map:
                        att['name'] = meta_map[att['url']].get('name', att['name'])
                        att['description'] = meta_map[att['url']].get('description', att.get('description', ''))
            except: pass

        if files:
            for file in files:
                path = save_file(file, 'resources')
                if path:
                    current_attachments.append({
                        'name': file.filename,
                        'url': path,
                        'type': 'file',
                        'description': ''
                    })
        
        if remove_urls:
            current_attachments = [att for att in current_attachments if att['url'] not in remove_urls]
            
        page.attachments = current_attachments
        
        if structured_data_str:
            try: page.structured_data = json.loads(structured_data_str)
            except: pass

        page.updated_at = datetime.utcnow()
        db.session.commit()
        return jsonify({'message': 'Page updated successfully', 'page': {
            'page_name': page.page_name,
            'title': page.title,
            'content': page.content,
            'attachments': page.attachments,
            'structured_data': page.structured_data
        }})
        
    except Exception as e:
        if not use_firestore: db.session.rollback()
        return jsonify({'error': str(e)}), 500
