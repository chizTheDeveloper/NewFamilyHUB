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
        # Upload to Firebase Storage
        blob_path = f"{subfolder + '/' if subfolder else ''}{filename}"
        blob = bucket.blob(blob_path)
        blob.upload_from_file(file, content_type=file.content_type)
        blob.make_public()
        return blob.public_url
    
    # Fallback to local (development)
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../frontend-nextjs/public/assets/uploads'))
    if subfolder:
        base_dir = os.path.join(base_dir, subfolder)
    os.makedirs(base_dir, exist_ok=True)
    file_path = os.path.join(base_dir, filename)
    file.save(file_path)
    return f'/assets/uploads/{subfolder + "/" if subfolder else ""}{filename}'

@admin_bp.route('/login', methods=['POST'])
@cross_origin()
@limiter.limit("5 per minute")
def login():
    # Bypass DB check for specified reason
    return jsonify({
        'message': 'Login successful (Bypass Mode)',
        'token': 'mock-jwt-token-bypass',
        'user': {'username': 'admin'}
    }), 200

@admin_bp.route('/stats', methods=['GET'])
@cross_origin()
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
@cross_origin()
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
@cross_origin()
def create_event():
    try:
        # Use request.form for text fields and request.files for uploads
        title = request.form.get('title')
        content = request.form.get('content')
        date_str = request.form.get('event_date')
        category = request.form.get('category', 0)
        
        image_file = request.files.get('image_file')
        
        # Save file if uploaded, otherwise fallback to URL or default
        saved_path = save_file(image_file, 'events')
        image_url = request.form.get('image_url', '')

        event_date = datetime.strptime(date_str, '%Y-%m-%d') if date_str else datetime.now()

        # Handle multiple gallery images
        gallery_files = request.files.getlist('gallery_images')
        gallery_image_urls = []
        
        if gallery_files:
            for file in gallery_files:
                path = save_file(file, 'gallery')
                if path:
                    gallery_image_urls.append(path)

        new_event = Event(
            title=title,
            event_date=event_date,
            content=content,
            image=saved_path if saved_path else image_url, # Storing path in 'image' column usually
            image_url=saved_path if saved_path else image_url, # Storing in both for compatibility
            category=int(category),
            event_category=int(category), # Ensure this matches for gallery filtering
            event_image_urls=gallery_image_urls if gallery_image_urls else None
        )
        
        try:
            db.session.add(new_event)
            db.session.commit()
            return jsonify({'message': 'Event created successfully', 'id': new_event.id}), 201
        except Exception as e:
            db.session.rollback()
            # Log error to file for debugging
            with open("backend_error.log", "w") as f:
                f.write(f"First commit failed: {str(e)}")
            
            # Fallback: Try saving without event_image_urls (in case column is missing)
            print(f"Commit failed with images, retrying without: {e}")
            fallback_event = Event(
                title=title,
                event_date=event_date,
                content=content,
                image=saved_path if saved_path else image_url,
                image_url=saved_path if saved_path else image_url,
                category=int(category)
                # Omit event_image_urls
            )
            db.session.add(fallback_event)
            db.session.commit()
            return jsonify({'message': 'Event created (partial - check logs)', 'id': fallback_event.id}), 201

    except Exception as e:
        db.session.rollback()
        # Log fatal error
        with open("backend_error.log", "a") as f:
            f.write(f"\nFatal error: {str(e)}")
        print(f"Error creating event: {e}") # Debug log
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/events/<int:id>', methods=['DELETE'])
@cross_origin()
def delete_event(id):
    event = Event.query.get(id)
    if not event:
        return jsonify({'error': 'Event not found'}), 404
        
    db.session.delete(event)
    db.session.commit()
    return jsonify({'message': 'Event deleted successfully'})

@admin_bp.route('/events/<int:id>', methods=['PUT'])
@cross_origin()
def update_event(id):
    try:
        event = Event.query.get(id)
        if not event:
            return jsonify({'error': 'Event not found'}), 404

        title = request.form.get('title')
        content = request.form.get('content')
        date_str = request.form.get('event_date')
        category = request.form.get('category')
        
        if title: event.title = title
        if content: event.content = content
        if date_str: event.event_date = datetime.strptime(date_str, '%Y-%m-%d')
        if category: 
            event.category = int(category)
            event.event_category = int(category)

        # Handle Main Image Update
        image_file = request.files.get('image_file')
        if image_file:
            saved_path = save_file(image_file, 'events')
            if saved_path:
                event.image = saved_path
                event.image_url = saved_path
        
        # Handle Gallery Images (Append)
        gallery_files = request.files.getlist('gallery_images')
        if gallery_files:
            current_images = list(event.event_image_urls) if event.event_image_urls else []
            for file in gallery_files:
                path = save_file(file, 'gallery')
                if path:
                    current_images.append(path)
            event.event_image_urls = current_images

        # Handle Gallery Images Removal
        # Expecting a list of URLs to remove: 'remove_gallery_images'
        remove_images = request.form.getlist('remove_gallery_images')
        if remove_images and event.event_image_urls:
             # Filter out images that are in the remove list
             updated_images = [img for img in event.event_image_urls if img not in remove_images]
             event.event_image_urls = updated_images

        db.session.commit()
        return jsonify({'message': 'Event updated successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


# --- Blog (Nuggets) Management ---

@admin_bp.route('/blogs', methods=['GET'])
@cross_origin()
def list_blogs():
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        docs = firestore_service.get_all('nuggets', order_by='id', descending=True)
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
@cross_origin()
def create_blog():
    try:
        title = request.form.get('title')
        content = request.form.get('content')
        image_file = request.files.get('image_file')
        
        saved_path = save_file(image_file, 'blogs')
        image_url = request.form.get('image_url', '')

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

@admin_bp.route('/blogs/<int:id>', methods=['DELETE'])
@cross_origin()
def delete_blog(id):
    blog = Nugget.query.get(id)
    if not blog:
        return jsonify({'error': 'Blog not found'}), 404
    db.session.delete(blog)
    db.session.commit()
    return jsonify({'message': 'Blog deleted'})

@admin_bp.route('/blogs/<int:id>', methods=['PUT'])
@cross_origin()
def update_blog(id):
    try:
        blog = Nugget.query.get(id)
        if not blog:
            return jsonify({'error': 'Blog not found'}), 404

        title = request.form.get('title')
        content = request.form.get('content')
        
        if title: blog.title = title
        if content: blog.content = content

        image_file = request.files.get('image_file')
        if image_file:
            saved_path = save_file(image_file, 'blogs')
            if saved_path:
                blog.image = saved_path
                blog.image_url = saved_path
            
        db.session.commit()
        return jsonify({'message': 'Blog updated successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# --- Newsletter Management ---

@admin_bp.route('/newsletters', methods=['GET'])
@cross_origin()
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
@cross_origin()
def create_newsletter():
    try:
        title = request.form.get('title')
        edition = request.form.get('edition')
        description = request.form.get('description')
        file_type = request.form.get('file_type', 'pdf')
        
        file = request.files.get('file')
        
        saved_path = save_file(file, 'newsletters')
        # If user provides URL manually as fallback
        external_url = request.form.get('image_url', '')
        
        final_path = saved_path if saved_path else external_url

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

@admin_bp.route('/newsletters/<int:id>', methods=['DELETE'])
@cross_origin()
def delete_newsletter(id):
    nl = Newsletter.query.get(id)
    if not nl:
        return jsonify({'error': 'Newsletter not found'}), 404
    db.session.delete(nl)
    db.session.commit()
    return jsonify({'message': 'Newsletter deleted'})

# --- Page Content Management ---

@admin_bp.route('/pages/<string:page_name>', methods=['GET'])
@cross_origin()
def get_page_content(page_name):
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
@cross_origin()
def update_page_content(page_name):
    try:
        page = PageContent.query.filter_by(page_name=page_name).first()
        if not page:
             # Create if not exists (though script should have handled it)
            page = PageContent(page_name=page_name)
            db.session.add(page)
        
        title = request.form.get('title')
        content = request.form.get('content')
        
        if title: page.title = title
        if content: page.content = content
        
        # Current attachments
        current_attachments = list(page.attachments) if page.attachments else []
        
        # Handle metadata updates (sent as JSON string)
        attachments_data_str = request.form.get('attachments_data')
        if attachments_data_str:
            try:
                # Expecting a list of dicts with url, name, description
                updated_metadata = json.loads(attachments_data_str)
                # Map by URL to update
                meta_map = {item['url']: item for item in updated_metadata}
                
                for att in current_attachments:
                    if att['url'] in meta_map:
                        att['name'] = meta_map[att['url']].get('name', att['name'])
                        att['description'] = meta_map[att['url']].get('description', att.get('description', ''))
            except json.JSONDecodeError:
                pass

        # Handle file uploads (append to attachments)
        files = request.files.getlist('attachments')
        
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
        
        # Handle attachment removal
        remove_urls = request.form.getlist('remove_attachments')
        if remove_urls:
            current_attachments = [att for att in current_attachments if att['url'] not in remove_urls]
            
        page.attachments = current_attachments
        
        # Handle structured data (JSON string)
        structured_data_str = request.form.get('structured_data')
        if structured_data_str:
            try:
                page.structured_data = json.loads(structured_data_str)
            except json.JSONDecodeError:
                pass # Ignore malformed JSON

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
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
