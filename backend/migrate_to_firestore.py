import os
import sys
from datetime import datetime

# Add the project root to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.app import create_app
from backend.app.models import db, Event, Newsletter, Nugget, CareerApplication, Admin, AdBanner, FocusGroupSubscriber, FocusGroup, VolunteerApplication, JoinUsApplication, PageContent
from backend.app.firestore_service import firestore_service

def migrate_model(model_class, collection_name):
    print(f"Migrating {model_class.__name__} to collection '{collection_name}'...")
    items = model_class.query.all()
    count = 0
    for item in items:
        data = {}
        for column in item.__table__.columns:
            value = getattr(item, column.name)
            if isinstance(value, datetime):
                data[column.name] = value
            elif hasattr(value, 'value'): # For Enums
                data[column.name] = value.value
            else:
                data[column.name] = value
        
        firestore_service.add_document(collection_name, data, document_id=item.id if hasattr(item, 'id') else None)
        count += 1
    print(f"Successfully migrated {count} items.")

def run_migration():
    app = create_app()
    with app.app_context():
        # List of models and their corresponding collection names
        migrations = [
            (Event, 'events'),
            (Newsletter, 'newsletters'),
            (Nugget, 'nuggets'),
            (CareerApplication, 'career_applications'),
            (Admin, 'admin'),
            (AdBanner, 'ad_banner'),
            (FocusGroup, 'focus_groups'),
            (FocusGroupSubscriber, 'focus_group_subscribers'),
            (VolunteerApplication, 'volunteer_applications'),
            (JoinUsApplication, 'join_us_applications'),
            (PageContent, 'page_content'),
        ]

        for model, collection in migrations:
            try:
                migrate_model(model, collection)
            except Exception as e:
                print(f"Error migrating {model.__name__}: {e}")

if __name__ == "__main__":
    run_migration()
