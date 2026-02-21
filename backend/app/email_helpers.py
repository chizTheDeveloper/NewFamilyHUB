# app/email_helpers.py

import os
from flask import current_app, render_template
from flask_mail import Message
from .models import CareerApplication, VolunteerApplication, JoinUsApplication, FocusGroupSubscriber, FocusGroup
from .extensions import mail, bucket
from datetime import datetime
from dotenv import find_dotenv, load_dotenv

dotenv_path = find_dotenv()
load_dotenv(dotenv_path)
ADMIN_EMAIL = os.getenv("FHUB_EMAIL")

def send_job_application_email_logic(applicant_id):
    ca = CareerApplication.query.get(applicant_id)
    if not ca:
        current_app.logger.error(f"No CareerApplication found for id={applicant_id}")
        return

    # 1 Send user confirmation
    user_msg = Message(
        subject=f"Your application for {ca.job_title}",
        recipients=[ca.email]
    )
    user_msg.html = render_template(
        'emails/job_application_received.html',
        first_name=ca.full_name.split()[0],
        job_title=ca.job_title
    )
    mail.send(user_msg)

    # 2 Send admin notification with attachments
    admin_msg = Message(
        subject=f"[Admin] New Job Application: {ca.job_title}",
        recipients=[ADMIN_EMAIL]
    )
    # Render admin template
    admin_msg.html = render_template(
        'emails/admin/job_application_notification.html',
        application=ca
    )

    # Attach resume
    if ca.resume_path:
        blob = bucket.blob(ca.resume_path)
        data = blob.download_as_bytes()
        admin_msg.attach(
            filename = blob.name.rsplit('/',1)[-1],
            content_type = blob.content_type,
            data = data
        )
    # Attach cover letter
    if ca.cover_letter_path:
        blob2 = bucket.blob(ca.cover_letter_path)
        data2 = blob2.download_as_bytes()
        admin_msg.attach(
            filename = blob2.name.rsplit('/',1)[-1],
            content_type = blob2.content_type,
            data = data2
        )

    mail.send(admin_msg)

def send_volunteer_email_logic(volunteer_id):
    v = VolunteerApplication.query.get(volunteer_id)
    if not v:
        current_app.logger.error(f"No VolunteerApplication found for id={volunteer_id}")
        return

    # User confirmation
    user_msg = Message(
        subject="Your Volunteer Application Received",
        recipients=[v.email]
    )
    user_msg.html = render_template(
        'emails/volunteer_application_received.html',
        first_name=v.full_name.split()[0],
        full_name=v.full_name,
        phone=v.phone_number,
        city=v.city,
        linkedIn=v.linkedIn,
        capacity=v.capacity,
        volunteered=v.volunteered
    )
    mail.send(user_msg)

    # Admin notification
    admin_msg = Message(
        subject=f"[Admin] New Volunteer Application: {v.full_name}",
        recipients=[ADMIN_EMAIL]
    )
    admin_msg.html = render_template(
        'emails/admin/volunteer_application_notification.html',
        application=v
    )
    mail.send(admin_msg)


def send_join_us_email_logic(join_us_id):
    j = JoinUsApplication.query.get(join_us_id)
    if not j:
        current_app.logger.error(f"No JoinUsApplication found for id={join_us_id}")
        return

    # User confirmation
    user_msg = Message(
        subject="Your Join-Us Request Received",
        recipients=[j.email]
    )
    user_msg.html = render_template(
        'emails/join_us_received.html',
        first_name=j.full_name.split()[0],
        full_name=j.full_name,
        date_arrived=j.date_arrived,
        city=j.city
    )
    mail.send(user_msg)

    # Admin notification
    admin_msg = Message(
        subject=f"[Admin] New Join-Us Request: {j.full_name}",
        recipients=[ADMIN_EMAIL]
    )
    admin_msg.html = render_template(
        'emails/admin/join_us_notification.html',
        application=j
    )
    mail.send(admin_msg)


def send_focus_group_email_logic(subscriber_id):
    f = FocusGroupSubscriber.query.get(subscriber_id)

    if not f:
        current_app.logger.error(f"No FocusGroupSubscriber found for id={subscriber_id}")
        return
    focus_group = FocusGroup.query.get(f.focus_group_id)
    # User confirmation
    user_msg = Message(
        subject=f"Your Registration for {focus_group.name}",
        recipients=[f.email]
    )
    user_msg.html = render_template(
        'emails/focus_group_registration.html',
        full_name=f"{f.first_name} {f.last_name}",
        email=f.email,
        phone=f.phone,
        selected_group=focus_group.name,
        day=f.attendance_day,
        time=f.attendance_time
    )
    mail.send(user_msg)

    # Admin notification
    admin_msg = Message(
        subject=f"[Admin] New Focus Group Registration: {focus_group.name}",
        recipients=[ADMIN_EMAIL]
    )
    admin_msg.html = render_template(
        'emails/admin/focus_group_notification.html',
        full_name=f"{f.first_name} {f.last_name}",
        email=f.email,
        phone=f.phone,
        selected_group=focus_group.name,
        day=f.attendance_day,
        time=f.attendance_time,
        sumitted_at=f.subscription_date
    )
    mail.send(admin_msg)


def send_contact_us_email_logic(user_info):
    # user_info is a dict with first_name, email, message
    fn    = user_info.get('first_name')
    email = user_info.get('email')
    msg_b = user_info.get('message')
    timestamp = datetime.utcnow().strftime("%B %d, %Y @ %H:%M")

    if not email or not msg_b:
        current_app.logger.error("Invalid user_info for contact-us email")
        return

    # User confirmation
    user_msg = Message(
        subject="We’ve Received Your Message",
        recipients=[email]
    )
    user_msg.html = render_template(
        'emails/contact_us_received.html',
        first_name=fn,
        message=msg_b
    )
    mail.send(user_msg)

    # Admin notification
    admin_msg = Message(
        subject="[Admin] New Contact-Us Message",
        recipients=[ADMIN_EMAIL]
    )
    admin_msg.html = render_template(
        'emails/admin/contact_us_notification.html',
        info=user_info,
        timestamp=timestamp
    )
    mail.send(admin_msg)
