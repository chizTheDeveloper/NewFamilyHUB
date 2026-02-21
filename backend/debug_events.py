import sys
import os
from sqlalchemy import text

sys.path.append(os.getcwd())

from app import create_app
from app.extensions import db

app = create_app()

def inspect_events():
    with app.app_context():
        print("Connected to database.")
        with db.engine.connect() as conn:
            # Use raw SQL to handle potential JSON column issues in SQLite
            result = conn.execute(text("SELECT id, title, event_category, event_image_urls, image FROM events"))
            events = result.fetchall()
            print(f"Found {len(events)} events.")
            for e in events:
                # e[2] is category, e[3] is gallery images
                print(f"ID: {e[0]} | Title: {e[1]} | Category: {e[2]} | Images: {e[3]} | MainImage: {e[4]}")

if __name__ == "__main__":
    try:
        inspect_events()
    except Exception as e:
        print(f"Error: {e}")
