import os
from backend.app import create_app
from backend.app.models import Event

def list_sql_events():
    app = create_app()
    with app.app_context():
        events = Event.query.all()
        print("SQL Events Summary:")
        for e in events:
            print(f"ID: {e.id} | Title: {e.title} | Date: {e.event_date}")

if __name__ == "__main__":
    list_sql_events()
