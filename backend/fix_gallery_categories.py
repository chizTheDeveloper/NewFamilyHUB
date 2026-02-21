import sys
import os
from sqlalchemy import text

sys.path.append(os.getcwd())

from app import create_app
from app.extensions import db

app = create_app()

def fix_categories():
    with app.app_context():
        print("Connected to database.")
        with db.engine.connect() as conn:
            # Check current state
            result = conn.execute(text("SELECT id, title, category, event_category FROM events WHERE category=1"))
            events = result.fetchall()
            print(f"Found {len(events)} gallery events (category=1).")
            
            needs_fix = [e for e in events if e[3] != 1]
            print(f"Events needing fix (event_category != 1): {len(needs_fix)}")
            
            if needs_fix:
                print("Fixing event categories...")
                conn.execute(text("UPDATE events SET event_category = 1 WHERE category = 1"))
                conn.commit()
                print("SUCCESS: Updated events.")
            else:
                print("No fix needed.")
                
            # Verify
            result = conn.execute(text("SELECT id, title, category, event_category FROM events WHERE category=1"))
            for e in result.fetchall():
                 print(f"ID: {e[0]} | Title: {e[1]} | Category: {e[2]} | EventCategory: {e[3]}")

if __name__ == "__main__":
    fix_categories()
