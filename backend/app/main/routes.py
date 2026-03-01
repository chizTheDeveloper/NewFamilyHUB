import os
import re
from collections import defaultdict
from flask import Blueprint, jsonify, url_for, current_app, abort, request, Response
from flask_cors import cross_origin
from ..models import Event, Newsletter, FileTypeEnum, Nugget, CareerApplication, db, VolunteerApplication, JoinUsApplication, FocusGroupSubscriber, FocusGroup, PageContent
from ..utils import strip_tags, ordinal, allowed_file
from datetime import datetime
from werkzeug.utils import secure_filename
from flask_mail import Message
from ..extensions import mail, bucket, limiter
from ..tasks import enqueue_email_task
from dotenv import find_dotenv, load_dotenv
from threading import Thread
from app.email_helpers import send_job_application_email_logic, send_volunteer_email_logic, send_contact_us_email_logic
from ..firestore_service import firestore_service

dotenv_path = find_dotenv()
load_dotenv(dotenv_path)
api_bp = Blueprint('api', __name__, url_prefix='/api')

def send_email_in_background(msg):
    mail.send(msg)
    
def _send_async(fn, *args):
    app = current_app._get_current_object()
    def _wrapped():
        with app.app_context():
            fn(*args)
    Thread(target=_wrapped).start()

# API Routes for React Frontend

@api_bp.route('/health')
@cross_origin()
@limiter.limit("100 per minute")
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "FamilyHUB API is running"})

@api_bp.route('/site-info')
@cross_origin()
@limiter.limit("60 per minute")
def site_info():
    """Get basic site information"""
    return jsonify({
        "name": "The FamilyHUB Foundation",
        "description": "An open source organization with a community of contributors, mentors and individuals interested in supporting and guiding immigrant families in finding stability in Canada.",
        "mission_statement": "The FamilyHUB Foundation serves as a central support hub tailored specifically for immigrant families with children. These families often encounter significant challenges during their transitional phase into Canada. Navigating the complexities of integration can prove daunting, but with access to the right resources and support systems, these families can thrive and contribute meaningfully to their new communities.",
        "version": "2.0.0"
    })

@api_bp.route('/tasks/send-job-application-email', methods=['POST'])
@cross_origin()
def send_job_application_email():
    data = request.get_json()
    _send_async(send_job_application_email_logic, data['applicant_id'])
    return ("", 204)

@api_bp.route('/submit-job-application', methods=['POST'])
@cross_origin()
@limiter.limit("5 per minute")
def submit_job_application():
    """Submit job application"""
    try:
        # Get form data
        full_name = request.form.get('full_name')
        email = request.form.get('email')
        phone_number = request.form.get('phone_number')
        job_title = request.form.get('job_title')
        
        # Get uploaded files
        resume_file = request.files.get('resume')
        cover_letter_file = request.files.get('cover_letter')
        
        if not all([full_name, email, resume_file, cover_letter_file]):
            return jsonify({'error': 'Missing required fields'}), 400
        
        if not allowed_file(resume_file.filename) or not allowed_file(cover_letter_file.filename):
            return jsonify({'error': 'Invalid file type'}), 400
        
        # Save files to Firebase Storage (if bucket is available)
        resume_path = f"resumes/{secure_filename(resume_file.filename)}"
        cover_letter_path = f"cover_letters/{secure_filename(cover_letter_file.filename)}"
        
        if bucket:
            # Upload to Firebase
            resume_blob = bucket.blob(resume_path)
            resume_blob.upload_from_file(
                resume_file.stream,
                content_type=resume_file.content_type
            )
            
            cover_blob = bucket.blob(cover_letter_path)
            cover_blob.upload_from_file(
                cover_letter_file.stream,
                content_type=cover_letter_file.content_type
            )
        
        # Save application data to DB
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        
        if use_firestore:
            application_data = {
                'full_name': full_name,
                'email': email,
                'phone_number': phone_number,
                'cover_letter_path': cover_letter_path,
                'resume_path': resume_path,
                'job_title': job_title,
                'submitted_at': datetime.utcnow()
            }
            application_id = firestore_service.add_document('career_applications', application_data)
        else:
            application = CareerApplication(
                full_name=full_name,
                email=email,
                phone_number=phone_number,
                cover_letter_path=cover_letter_path,
                resume_path=resume_path,
                job_title=job_title
            )
            db.session.add(application)
            db.session.commit()
            application_id = application.id
        
        # Send confirmation email
        _send_async(send_job_application_email_logic, application_id)
        
        return jsonify({
            'message': f'Thank you {full_name}! We\'ve received your application and emailed you a confirmation.',
            'application_id': application_id
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api_bp.route("/events")
@cross_origin()
def get_events():
    """Get upcoming events"""
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_firestore:
        docs = firestore_service.get_all('events', order_by='event_date', descending=True)
        processed = []
        for doc in docs:
            event = doc.to_dict()
            # event_date in Firestore is a datetime object
            event_date = event.get('event_date')
            if isinstance(event_date, str):
                 event_date = datetime.fromisoformat(event_date)
            
            is_upcoming = event_date.date() >= datetime.now().date()
            clean_content = strip_tags(event.get('content', ""))
            
            processed.append({
                'id': doc.id,
                'title': event.get('title'),
                'content': event.get('content', ""),
                'summary': clean_content[:200] + ('...' if len(clean_content) > 200 else ''),
                'date': event_date.strftime('%Y-%m-%d'),
                'event_date': event_date.strftime('%Y-%m-%d'),
                'event_time': event_date.strftime('%H:%M'),
                'location': event.get('location', 'FamilyHUB Foundation'),
                'is_upcoming': is_upcoming,
                'image': event.get('image'),
                'event_category': event.get('event_category', 0),
                'formatted_date': event_date.strftime('%B %d, %Y'),
                'day_ordinal': ordinal(event_date.day)
            })
    else:
        rows = Event.query.order_by(Event.event_date.desc()).all()
        processed = []
        for event in rows:
            is_upcoming = event.event_date.date() >= datetime.now().date()
            clean_content = strip_tags(event.content) if event.content else ""
            processed.append({
                'id': event.id,
                'title': event.title,
                'content': event.content or "",
                'summary': clean_content[:200] + ('...' if len(clean_content) > 200 else ''),
                'date': event.event_date.strftime('%Y-%m-%d'),
                'event_date': event.event_date.strftime('%Y-%m-%d'),
                'event_time': event.event_date.strftime('%H:%M'),
                'location': event.location or 'FamilyHUB Foundation',
                'is_upcoming': is_upcoming,
                'image': event.image,
                'event_category': event.event_category,
                'formatted_date': event.event_date.strftime('%B %d, %Y'),
                'day_ordinal': ordinal(event.event_date.day)
            })
    
    return jsonify({
        'events': processed,
        'total': len(processed)
    })

@api_bp.route("/gallery")
@cross_origin()
def get_gallery():
    """Get gallery events with images"""
    use_fs = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    event_data = {}
    
    if use_fs:
        docs = firestore_service.get_all('events')
        print("DEBUG: Fetching gallery documents from Firestore...")
        for doc in docs:
            event = doc.to_dict()
            cat = event.get('category', 0)
            title = event.get('title', 'Unknown')
            image_urls = event.get('event_image_urls', [])
            
            print(f"DEBUG: Checking event '{title}' (ID: {doc.id}) - Category: {cat}, Images: {len(image_urls) if image_urls else 0}")
            
            # Filter for category 1 (Gallery items)
            try:
                if int(cat) != 1:
                    print(f"DEBUG: Skipping '{title}' - Category {cat} != 1")
                    continue
            except (ValueError, TypeError):
                print(f"DEBUG: Skipping '{title}' - Invalid category {cat}")
                continue
                
            if not image_urls:
                print(f"DEBUG: Skipping '{title}' - No image URLs")
                continue
                
            # Use doc.id as the key to avoid folder name issues
            event_data[doc.id] = {
                "id": doc.id,
                "event_title": title,
                "event_images": image_urls,
                "category": "Gallery",
                "description": strip_tags(event.get('content', '')),
                "event_date": event.get('event_date')
            }
            print(f"DEBUG: Added '{title}' to gallery data")
        print(f"DEBUG: Final gallery count: {len(event_data)}")
    else:
        # Only fetch events that have gallery images (event_category = 1)
        events = Event.query.filter_by(event_category=1).all()
        
        for event in events:
            if not event.event_image_urls:
                continue  # Skip if there are no images
            
            # Extract and format a clean title
            folder_name = event.image.split('/')[1] if '/' in event.image else event.image
            
            event_data[folder_name] = {
                "id": event.id,
                "event_title": event.title,
                "event_images": event.event_image_urls,
                "category": "Gallery",
                "description": strip_tags(event.content) if event.content else "",
                "event_date": event.event_date.strftime('%Y-%m-%d')
            }
    
    return jsonify({
        'gallery_data': event_data,
        'total_events': len(event_data)
    })

@api_bp.route("/gallery/<string:id>")
@cross_origin()
def get_event_images(id):
    """Get images for a specific event by ID or folder name"""
    use_fs = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if use_fs:
        doc = firestore_service.get_document('events', id)
        if not doc.exists:
            abort(404)
        event = doc.to_dict()
        event_data = {
            "id": id,
            "event_title": event.get('title'),
            "event_images": event.get('event_image_urls', []),
            "title": event.get('title'),
            "content": event.get('content')
        }
    else:
        # Handle the int/string ID ambiguity in SQLite
        try:
            event = Event.query.get(int(id))
            if not event:
                # Try folder name fallback
                event = Event.query.filter(
                    (Event.image == id) | 
                    (Event.image.like(f"%/{id}%"))
                ).first_or_404()
        except ValueError:
            # Not an int, try folder name
            event = Event.query.filter(
                (Event.image == id) | 
                (Event.image.like(f"%/{id}%"))
            ).first_or_404()
        
        event_data = {
            "id": event.id,
            "event_title": event.title,
            "event_images": event.event_image_urls or [],
            "title": event.title,
            "content": event.content
        }
    
    return jsonify(event_data)

@api_bp.route('/newsletters')
@api_bp.route('/newsletters/<string:slug>')
@cross_origin()
def get_newsletters(slug=None):
    """Get newsletters or a single newsletter by edition/slug"""
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if slug:
        # Fetch single newsletter
        if use_firestore:
            # Try by ID first, then by edition (slug)
            doc = firestore_service.get_document('newsletters', slug)
            if not doc.exists:
                docs = firestore_service.get_all('newsletters')
                for d in docs:
                    if d.to_dict().get('edition') == slug:
                        doc = d
                        break
            
            if not doc or not doc.exists:
                abort(404)
            
            nl = doc.to_dict()
            return jsonify({
                'id': doc.id,
                'title': nl.get('title'),
                'edition': nl.get('edition'),
                'publication_date': nl.get('created_at').strftime('%Y-%m-%d') if hasattr(nl.get('created_at'), 'strftime') else nl.get('created_at'),
                'category': 'Community', # Default category
                'thumbnail': nl.get('image_url'),
                'contentHtml': nl.get('description', ''),
                'download_url': nl.get('image_url')
            })
        else:
            # SQLite: edition is unique and used as slug
            nl = Newsletter.query.filter_by(edition=slug).first()
            if not nl:
                nl = Newsletter.query.get(slug) # Try ID
            
            if not nl:
                abort(404)
                
            return jsonify({
                'id': nl.id,
                'title': nl.title,
                'edition': nl.edition,
                'publication_date': nl.created_at.strftime('%Y-%m-%d'),
                'category': 'Community',
                'thumbnail': nl.image_url,
                'contentHtml': nl.description,
                'download_url': nl.image_url
            })

    if use_firestore:
        docs = firestore_service.get_all('newsletters', order_by='edition', descending=True, limit=10)
        items = []
        for doc in docs:
            nl = doc.to_dict()
            edition = nl.get('edition', '')
            try:
                dt = datetime.strptime(edition, "%Y-%m")
                display_date = dt.strftime("%B '%y")
            except Exception:
                display_date = edition
            
            file_type = nl.get('file_type', 'pdf')
            if file_type == 'FileTypeEnum.PDF' or file_type == 'pdf':
                thumb = "/api/static/images/pdf-placeholder.jpg"
            else:
                thumb = nl.get('image_url')
            
            items.append({
                'id': doc.id,
                'slug': edition,
                'title': nl.get('title'),
                'edition': edition,
                'display_date': display_date,
                'thumbnail': thumb,
                'description': nl.get('description'),
                'file_type': file_type,
                'url': nl.get('image_url')
            })
    else:
        records = (
            Newsletter.query
            .order_by(Newsletter.edition.desc())
            .limit(10)
            .all()
        )
        items = []
        for nl in records:
            try:
                dt = datetime.strptime(nl.edition, "%Y-%m")
                display_date = dt.strftime("%B '%y")
            except Exception:
                display_date = nl.edition
            
            if nl.file_type is FileTypeEnum.PDF:
                thumb = "/api/static/images/pdf-placeholder.jpg"
            else:
                thumb = nl.image_url
            
            items.append({
                'id': nl.id,
                'slug': nl.edition,
                'title': nl.title,
                'edition': nl.edition,
                'display_date': display_date,
                'thumbnail': thumb,
                'description': nl.description,
                'file_type': nl.file_type.value if nl.file_type else 'unknown',
                'url': nl.image_url if nl.image_url else None
            })
    
    return jsonify({
        'newsletters': items,
        'total': len(items)
    })

@api_bp.route('/nuggets')
@api_bp.route('/blog/posts')
@api_bp.route('/blog/posts/<string:slug>')
@cross_origin()
def get_nuggets(slug=None):
    """Get expressive ink nuggets / blog posts"""
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    if slug:
        # Fetch single nugget by slug (derived from title)
        if use_firestore:
            docs = firestore_service.get_all('nuggets')
            for doc in docs:
                n = doc.to_dict()
                # Simple slugification for comparison
                item_slug = n.get('title', '').lower().replace(' ', '-')
                if item_slug == slug or doc.id == slug:
                    return jsonify({
                        'id': doc.id,
                        'title': n.get('title'),
                        'slug': item_slug,
                        'summary': strip_tags(n.get('content', ''))[:200],
                        'author': 'FamilyHUB Team',
                        'publication_date': datetime.now().isoformat(),
                        'feature_image_url': n.get('image_url'),
                        'content': n.get('content')
                    })
            abort(404)
        else:
            # SQLite slug check
            raw = Nugget.query.all()
            for n in raw:
                item_slug = n.title.lower().replace(' ', '-')
                if item_slug == slug or str(n.id) == slug:
                    return jsonify({
                        'id': n.id,
                        'title': n.title,
                        'slug': item_slug,
                        'summary': strip_tags(n.content)[:200],
                        'author': 'FamilyHUB Team',
                        'publication_date': datetime.now().isoformat(),
                        'feature_image_url': n.image_url,
                        'content': n.content
                    })
            abort(404)

    if use_firestore:
        docs = firestore_service.get_all('nuggets', order_by='id', descending=True)
        nuggets = []
        for doc in docs:
            n = doc.to_dict()
            img = n.get('image_url')
            if not img:
                img = 'https://firebasestorage.googleapis.com/v0/b/familyhub-76918.firebasestorage.app/o/Events%2Ffhub.jpg?alt=media&token=eeeacaa7-09a7-4d4a-bc7c-567bba285f77'
            
            full = strip_tags(n.get('content', ""))
            short = (full[:120] + '...') if len(full) > 120 else full
            item_slug = n.get('title', '').lower().replace(' ', '-')
            
            nuggets.append({
                'id': doc.id,
                'slug': item_slug,
                'title': n.get('title'),
                'image': img,
                'feature_image_url': img,
                'summary': short,
                'author': 'FamilyHUB Team',
                'publication_date': datetime.now().isoformat(),
                'full_content': full,
                'truncated': short,
                'content': n.get('content')
            })
    else:
        raw = Nugget.query.order_by(Nugget.id.desc()).all()
        nuggets = []
        for n in raw:
            img = n.image_url
            if not img:
                img = 'https://firebasestorage.googleapis.com/v0/b/familyhub-76918.appspot.com/o/Events%2Ffhub.jpg?alt=media&token=eeeacaa7-09a7-4d4a-bc7c-567bba285f77'
            
            full = strip_tags(n.content)
            short = (full[:120] + '...') if len(full) > 120 else full
            item_slug = n.title.lower().replace(' ', '-')
            
            nuggets.append({
                'id': n.id,
                'slug': item_slug,
                'title': n.title,
                'image': img,
                'feature_image_url': img,
                'summary': short,
                'author': 'FamilyHUB Team',
                'publication_date': datetime.now().isoformat(),
                'full_content': full,
                'truncated': short,
                'content': n.content
            })
    
    return jsonify(nuggets)

@api_bp.route('/focus-groups')
@cross_origin()
def get_focus_groups():
    """Get available focus groups"""
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    group_data = []
    if use_firestore:
        docs = firestore_service.get_all('focus_groups')
        for doc in docs:
            group = doc.to_dict()
            group_data.append({
                'id': doc.id,
                'name': group.get('name'),
                'description': group.get('description'),
                'available_times': group.get('available_times', {})
            })
    else:
        groups = FocusGroup.query.all()
        for group in groups:
            group_data.append({
                'id': group.id,
                'name': group.name,
                'description': group.description,
                'available_times': group.available_times or {}
            })

    return jsonify({
        'groups': group_data,
        'total': len(group_data)
    })

@api_bp.route('/focus-group', methods=['POST'])
@cross_origin()
@limiter.limit("5 per minute")
def submit_focus_group():
    """Submit focus group registration"""
    try:
        data = request.get_json()

        # Extract day and time from selected slot (e.g. "Monday 10:30am - 11:30am")
        # Assuming format "Day TimeRange"
        selected_time_slot = data.get('selected_time', '')
        parts = selected_time_slot.split(' ', 1)
        day = parts[0] if parts else ''
        time_val = parts[1] if len(parts) > 1 else ''

        # Create new focus group subscriber
        use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
        
        if use_firestore:
            subscriber_data = {
                'email': data.get('email'),
                'first_name': data.get('first_name'),
                'last_name': data.get('last_name'),
                'phone': data.get('phone'),
                'focus_group_id': data.get('focus_group_id'),
                'attendance_day': day,
                'attendance_time': time_val,
                'subscription_date': datetime.utcnow()
            }
            subscriber_id = firestore_service.add_document('focus_group_subscribers', subscriber_data)
        else:
            subscriber = FocusGroupSubscriber(
                email=data.get('email'),
                first_name=data.get('first_name'),
                last_name=data.get('last_name'),
                phone=data.get('phone'),
                focus_group_id=data.get('focus_group_id'),
                attendance_day=day,
                attendance_time=time_val
            )
            db.session.add(subscriber)
            db.session.commit()
            subscriber_id = subscriber.id

        return jsonify({
            'message': 'Registration submitted successfully!',
            'id': subscriber_id
        }), 201

    except Exception as e:
        current_app.logger.error(f"Focus group registration error: {e}")
        return jsonify({'error': 'Failed to submit registration'}), 500

@api_bp.route('/pages/<string:page_name>')
@cross_origin()
def get_page_content(page_name):
    """Get content for a specific dynamic page"""
    use_firestore = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    
    page_data = None
    if use_firestore:
        # Search in 'page_content' collection where page_name matches
        # firestore_service.get_all returns a stream, we filter manually or could add query support
        # For simplicity, we filter manually as the number of pages is small
        docs = firestore_service.get_all('page_content')
        for doc in docs:
            data = doc.to_dict()
            if data.get('page_name') == page_name:
                page_data = {
                    'page_name': data.get('page_name'),
                    'title': data.get('title'),
                    'content': data.get('content'),
                    'attachments': data.get('attachments', []),
                    'structured_data': data.get('structured_data', {})
                }
                break
    else:
        page = PageContent.query.filter_by(page_name=page_name).first()
        if page:
            page_data = {
                'page_name': page.page_name,
                'title': page.title,
                'content': page.content,
                'attachments': page.attachments or [],
                'structured_data': page.structured_data or {}
            }
    
    if not page_data:
        return jsonify({
            'page_name': page_name,
            'title': page_name.replace('-', ' ').title(),
            'content': '',
            'attachments': [],
            'structured_data': {}
        })
    
    return jsonify(page_data)

@api_bp.route('/admin/focus-group-subscribers')
@cross_origin()
def get_focus_group_subscribers():
    """Get all focus group subscribers for admin"""
    subscribers = FocusGroupSubscriber.query.order_by(FocusGroupSubscriber.subscription_date.desc()).all()
    
    data = []
    for sub in subscribers:
        data.append({
            'id': sub.id,
            'first_name': sub.first_name,
            'last_name': sub.last_name,
            'email': sub.email,
            'phone': sub.phone,
            'group_name': sub.group.name if sub.group else 'Unknown',
            'attendance_day': sub.attendance_day,
            'attendance_time': sub.attendance_time,
            'subscription_date': sub.subscription_date.strftime('%Y-%m-%d %H:%M')
        })
        
    return jsonify({
        'subscribers': data,
        'total': len(data)
    })
