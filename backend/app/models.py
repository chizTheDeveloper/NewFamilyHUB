import os
from .extensions import db
from datetime import datetime
from enum import Enum
from sqlalchemy import Enum as SQLAEnum
from dotenv import find_dotenv, load_dotenv

dotenv_path =find_dotenv()
load_dotenv(dotenv_path)

class Event(db.Model):
    __tablename__ = 'events'
    id             = db.Column(db.Integer, primary_key=True)
    event_date     = db.Column(db.DateTime,  nullable=False)
    title          = db.Column(db.String(200), nullable=False)
    content        = db.Column(db.Text,     nullable=False)
    image          = db.Column(db.String(200), nullable=False, default=os.getenv("DEFAULT_IMAGE_PATH"))
    image_url      = db.Column(db.Text, nullable=False, default=os.getenv("DEFAULT_IMAGE_URL"))
    category       = db.Column(db.Integer,  nullable=False, default=0)
    event_category = db.Column(db.Integer,  server_default="0")
    event_image_urls = db.Column(db.JSON, nullable=True)
    
class FileTypeEnum(Enum):
    PDF = 'pdf'
    IMAGE = 'image'

class Newsletter(db.Model):
    __tablename__ = 'newsletters'

    id = db.Column(db.Integer, primary_key=True)
    edition = db.Column(db.String(7), nullable=False, unique=True)  # YYYY-MM
    image = db.Column(db.String(255), nullable=False, default=os.getenv("DEFAULT_IMAGE_PATH"))
    image_url      = db.Column(db.Text, nullable=False, default=os.getenv("DEFAULT_IMAGE_URL"))
    title = db.Column(db.String(100), nullable=True)
    description = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    cover_image = db.Column(db.String(255), nullable=True)
    file_type = db.Column(
        SQLAEnum(
            FileTypeEnum,
            name="filetypeenum",
            values_callable=lambda enum_cls: [e.value for e in enum_cls],
            native_enum=False,        # store as plain VARCHAR
            create_constraint=True    # enforce the ENUM('pdf','image') on CREATE
        ),
        nullable=False,
        default=FileTypeEnum.PDF.value
    )

    def __repr__(self):
        return f"<Newsletter {self.edition} ({self.file_type.value})>"

class Nugget(db.Model):
    __tablename__ = 'nuggets'

    id      = db.Column(db.Integer, primary_key=True)
    title   = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text,    nullable=False)
    image   = db.Column(db.String(200), nullable=False, default=os.getenv("DEFAULT_IMAGE_PATH"))
    image_url      = db.Column(db.Text, nullable=False, default=os.getenv("DEFAULT_IMAGE_URL"))

    def __repr__(self):
        return f"<Nugget {self.id}: {self.title!r}>"

class CareerApplication(db.Model):
    __tablename__ = 'career_applications'

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone_number = db.Column(db.String(30), nullable=False)
    cover_letter_path = db.Column(db.String(255), nullable=False)
    resume_path = db.Column(db.String(255), nullable=False)
    job_title = db.Column(db.String(255), nullable=False)
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<CareerApplication {self.full_name} ({self.email})>"

class Admin(db.Model):
    __tablename__ = 'admin'
    adid     = db.Column(db.Integer,   primary_key=True)
    username = db.Column(db.String(40), nullable=False)
    password = db.Column(db.String(40), nullable=False)
    pre      = db.Column(db.String(40), nullable=False)

    def __repr__(self):
        return f"<Admin {self.username}>"

class AdBanner(db.Model):
    __tablename__ = 'ad_banner'
    id          = db.Column(db.Integer, primary_key=True)
    banner_url  = db.Column(db.String(200), nullable=False)
    expiry_date = db.Column(db.Date,       nullable=False)
    caption     = db.Column(db.String(200), nullable=True)

    def __repr__(self):
        return f"<AdBanner {self.id} expires {self.expiry_date}>"

class FocusGroupSubscriber(db.Model):
    __tablename__ = 'focus_group_subscribers'
    
    id                = db.Column(db.Integer, primary_key=True)
    first_name        = db.Column(db.String(100), nullable=False)
    last_name         = db.Column(db.String(100), nullable=False)
    email             = db.Column(db.String(255), nullable=False)
    phone             = db.Column(db.String(20),  nullable=True)
    group             = db.relationship("FocusGroup", back_populates="subscribers")
    focus_group_id    = db.Column(db.Integer, db.ForeignKey("focus_groups.id", ondelete="CASCADE"))
    subscription_date = db.Column(db.DateTime, default=datetime.utcnow)
    attendance_time  = db.Column(db.String(25), nullable=False)
    attendance_day = db.Column(db.String(25), nullable=False)
    is_active         = db.Column(db.Boolean, default=True)

    def __repr__(self):
        return f"<Subscriber {self.first_name} {self.last_name}>"


class FocusGroup(db.Model):
    __tablename__ = "focus_groups"
    id         = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    available_times = db.Column(db.JSON, nullable=True, default=list)
    subscribers      = db.relationship(
        "FocusGroupSubscriber",
        back_populates="group",
        cascade="all, delete-orphan"
    )

    description = db.Column(db.Text, nullable=True)

class VolunteerApplication(db.Model):
    __tablename__ = 'volunteer_applications'

    id             = db.Column(db.Integer, primary_key=True)
    full_name      = db.Column(db.String(120), nullable=False)
    email          = db.Column(db.String(120), nullable=False)
    phone_number   = db.Column(db.String(30),  nullable=True)
    city           = db.Column(db.String(100), nullable=True)
    linkedIn       = db.Column(db.String(255), nullable=True)
    capacity       = db.Column(db.String(100), nullable=True)  # Mentor, Worker, etc.
    volunteered    = db.Column(db.String(10),  nullable=True)  # yes / no
    submitted_at   = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Volunteer {self.full_name} ({self.email})>"

class JoinUsApplication(db.Model):
    __tablename__ = 'join_us_applications'

    id             = db.Column(db.Integer, primary_key=True)
    full_name      = db.Column(db.String(120), nullable=False)
    email          = db.Column(db.String(120), nullable=False)
    phone_number   = db.Column(db.String(30),  nullable=True)
    city           = db.Column(db.String(100), nullable=True)
    date_arrived   = db.Column(db.String(50),  nullable=True)  # free-text or yyyy-mm-dd
    linkedIn       = db.Column(db.String(255), nullable=True)
    submitted_at   = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<JoinUs {self.full_name} ({self.email})>"

class PageContent(db.Model):
    __tablename__ = 'page_content'
    
    id = db.Column(db.Integer, primary_key=True)
    page_name = db.Column(db.String(50), unique=True, nullable=False) # e.g. 'what-to-know', 'scholarships'
    title = db.Column(db.String(200), nullable=True)
    content = db.Column(db.Text, nullable=True) # HTML or Markdown
    # Storing attachments as JSON: [{'name': 'file.pdf', 'url': '/assets/...'}]
    attachments = db.Column(db.JSON, nullable=True, default=list)
    # Storing structured data (e.g. scholarships list) as JSON
    structured_data = db.Column(db.JSON, nullable=True, default=list)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<PageContent {self.page_name}>"