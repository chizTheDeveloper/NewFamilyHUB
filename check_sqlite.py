import sqlite3
import os

def check_db():
    db_path = "backend/app.db"
    if not os.path.exists(db_path):
        print(f"DB not found at {db_path}")
        return

    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print("Checking events in SQLite...")
    cursor.execute("SELECT id, title, category, event_category, event_image_urls FROM events")
    rows = cursor.fetchall()
    
    for row in rows:
        print(f"ID: {row[0]}, Title: {row[1]}, Cat: {row[2]}, EvCat: {row[3]}, Images: {row[4]}")
    
    conn.close()

if __name__ == "__main__":
    check_db()
