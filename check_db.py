import sqlite3
import os

# Adjust path as necessary to find the actual database file. 
# Usually in instance/ or backend/ or root. 
# Based on file list, maybe backend/instance/project.db or similar.
# I'll try to find it first, but writing generic script.

def check_schema():
    # Common locations for Flask db
    possible_paths = [
        'backend/instance/app.db',
        'backend/app.db',
        'backend/database.db',
        'backend/db.sqlite3',
        'instance/app.db'
    ]
    
    db_path = None
    for p in possible_paths:
        if os.path.exists(p):
            db_path = p
            break
            
    if not db_path:
        # Search recursively in backend
        for root, dirs, files in os.walk('backend'):
            for file in files:
                if file.endswith('.db') or file.endswith('.sqlite'):
                    db_path = os.path.join(root, file)
                    break
            if db_path: break
            
    if not db_path:
        print("Could not find database file.")
        return

    print(f"Checking database at: {db_path}")
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    try:
        cursor.execute("PRAGMA table_info(events)")
        columns = cursor.fetchall()
        print("Columns in 'events' table:")
        found = False
        for col in columns:
            print(f"- {col[1]} ({col[2]})")
            if col[1] == 'event_image_urls':
                found = True
        
        if found:
            print("\nSUCCESS: 'event_image_urls' column exists.")
        else:
            print("\nFAILURE: 'event_image_urls' column is MISSING.")
            
    except Exception as e:
        print(f"Error reading database: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    check_schema()
