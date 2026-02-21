import sys
import os

# Ensure backend directory is in path
sys.path.append(os.getcwd())

from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

def fix_schema():
    with app.app_context():
        print("Connected to database.")
        try:
            # 1. Create any missing tables (e.g. newsletters)
            print("Checking for missing tables...")
            db.create_all()
            print("Verified tables.")

            # 2. Manual patches for existing tables (e.g. adding columns)
            with db.engine.connect() as conn:
                # 2a. Check 'events' table
                print("Checking 'events' table schema...")
                try:
                    # SQLite compatible check
                    result = conn.execute(text("PRAGMA table_info(events)"))
                    columns = [row[1] for row in result.fetchall()]
                    
                    if 'event_image_urls' in columns:
                        print("Column 'event_image_urls' ALREADY EXISTS.")
                    else:
                        print("Column 'event_image_urls' MISSING. Adding it...")
                        # SQLite doesn't have native JSON type in older versions, but TEXT works. 
                        # However, SQLAlchemy models use JSON. In SQLite it's usually TEXT.
                        conn.execute(text("ALTER TABLE events ADD COLUMN event_image_urls TEXT"))
                        conn.commit()
                        print("SUCCESS: Added 'event_image_urls' column.")
                except Exception as e:
                    print(f"Error patching events table: {e}")

                # 2b. Check 'newsletters' table
                print("Checking 'newsletters' table schema...")
                try:
                    result = conn.execute(text("PRAGMA table_info(newsletters)"))
                    columns = [row[1] for row in result.fetchall()]
                    
                    if 'file_type' in columns:
                         print("Column 'file_type' ALREADY EXISTS.")
                    else:
                        print("Column 'file_type' MISSING. Adding it...")
                        conn.execute(text("ALTER TABLE newsletters ADD COLUMN file_type VARCHAR(20) DEFAULT 'pdf'"))
                        conn.commit()
                        print("SUCCESS: Added 'file_type' column.")
                except Exception as e:
                    print(f"Error patching newsletters table: {e}")

        except Exception as e:
            with open("db_error.txt", "w") as f:
                f.write(str(e))
            print(f"Error updating database: {e}")

if __name__ == "__main__":
    fix_schema()
