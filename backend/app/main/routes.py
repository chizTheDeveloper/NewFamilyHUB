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
from ..extensions import mail, bucket
from ..tasks import enqueue_email_task
from dotenv import find_dotenv, load_dotenv
from threading import Thread
from app.email_helpers import send_job_application_email_logic, send_volunteer_email_logic, send_contact_us_email_logic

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
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "FamilyHUB API is running"})

@api_bp.route('/site-info')
@cross_origin()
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
        
        # Send confirmation email
        _send_async(send_job_application_email_logic, application.id)
        
        return jsonify({
            'message': f'Thank you {full_name}! We\'ve received your application and emailed you a confirmation.',
            'application_id': application.id
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api_bp.route("/events")
@cross_origin()
def get_events():
    """Get upcoming events"""
    rows = Event.query.order_by(Event.event_date.desc()).all()
    processed = []
    
    for event in rows:
        # Determine if event is upcoming or past
        is_upcoming = event.event_date.date() >= datetime.now().date()
        
        # Clean up content
        clean_content = strip_tags(event.content) if event.content else ""
        
        processed.append({
            'id': event.id,
            'title': event.title,
            'content': clean_content,
            'event_date': event.event_date.strftime('%Y-%m-%d'),
            'event_time': event.event_date.strftime('%H:%M'),
            'location': 'FamilyHUB Foundation',
            'is_upcoming': is_upcoming,
            'image': event.image,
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
    event_data = {}
    
    # Only fetch events that have gallery images (event_category = 1)
    events = Event.query.filter_by(event_category=1).all()
    
    for event in events:
        if not event.event_image_urls:
            continue  # Skip if there are no images
        
        # Extract and format a clean title
        folder_name = event.image.split('/')[1] if '/' in event.image else event.image
        title_parts = folder_name.split('_')
        clean_title = ' '.join(word.capitalize() for word in title_parts)
        
        event_data[folder_name] = {
            "id": event.id,
            "event_title": event.title,
            "event_images": event.event_image_urls
        }
    
    return jsonify({
        'gallery_data': event_data,
        'total_events': len(event_data)
    })

@api_bp.route("/gallery/<int:id>")
@cross_origin()
def get_event_images(id):
    """Get images for a specific event"""
    event = Event.query.get_or_404(id)
    
    # Extract and format a clean title
    folder_name = event.image.split('/')[1] if '/' in event.image else event.image
    title_parts = folder_name.split('_')
    clean_title = ' '.join(word.capitalize() for word in title_parts)
    
    event_data = {
        "id": event.id,
        "event_title": event.title,
        "event_images": event.event_image_urls or [],
        "title": event.title,
        "content": event.content
    }
    
    return jsonify(event_data)

@api_bp.route('/newsletters')
@cross_origin()
def get_newsletters():
    """Get latest newsletters"""
    records = (
        Newsletter.query
        .order_by(Newsletter.edition.desc())
        .limit(10)
        .all()
    )
    
    items = []
    for nl in records:
        # Edition display: "YYYY-MM" → "Month 'YY"
        try:
            dt = datetime.strptime(nl.edition, "%Y-%m")
            display_date = dt.strftime("%B '%y")
        except Exception:
            display_date = nl.edition
        
        # Thumbnail: placeholder for PDF, otherwise use image_url
        if nl.file_type is FileTypeEnum.PDF:
            thumb = "/api/static/images/pdf-placeholder.jpg"
        else:
            thumb = nl.image_url
        
        items.append({
            'id': nl.id,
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
@cross_origin()
def get_nuggets():
    """Get expressive ink nuggets"""
    raw = Nugget.query.order_by(Nugget.id.desc()).all()
    nuggets = []
    
    for n in raw:
        # Clean up image path and fallback if missing
        img = n.image_url
        if not img:
            img = 'https://firebasestorage.googleapis.com/v0/b/familyhubfoundation-d3220.firebasestorage.app/o/Events%2Ffhub.jpg?alt=media&token=eeeacaa7-09a7-4d4a-bc7c-567bba285f77'
        
        # Strip HTML tags and truncate
        full = strip_tags(n.content)
        if len(full) > 120:
            short = full[:120] + '...'
        else:
            short = full
        
        nuggets.append({
            'id': n.id,
            'title': n.title,
            'image': img,
            'full_content': full,
            'truncated': short,
            'content': n.content  # Include original HTML content
        })
    
    return jsonify({
        'nuggets': nuggets,
        'total': len(nuggets)
    })

@api_bp.route('/focus-groups')
@cross_origin()
def get_focus_groups():
    """Get available focus groups"""
    groups = FocusGroup.query.all()

    group_data = []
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

        return jsonify({
            'message': 'Registration submitted successfully!',
            'id': subscriber.id
        }), 201

    except Exception as e:
        current_app.logger.error(f"Focus group registration error: {e}")
        return jsonify({'error': 'Failed to submit registration'}), 500

@api_bp.route('/pages/<string:page_name>')
@cross_origin()
def get_page_content(page_name):
    """Get content for a specific dynamic page"""
    page = PageContent.query.filter_by(page_name=page_name).first()
    
    if not page:
        # Return default structure if not found (or 404 if prefer strict)
        return jsonify({
            'page_name': page_name,
            'title': page_name.replace('-', ' ').title(),
            'content': '',
            'attachments': []
        })
    
    return jsonify({
        'page_name': page.page_name,
        'title': page.title,
        'content': page.content,
        'attachments': page.attachments or [],
        'structured_data': page.structured_data or []
    })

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
