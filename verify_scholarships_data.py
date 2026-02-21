import sqlite3
import os
import json

DB_PATH = os.path.join(os.path.dirname(__file__), 'backend', 'app.db')

if not os.path.exists(DB_PATH):
    print("DB file not found!")
    exit(1)

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

try:
    cursor.execute("SELECT structured_data FROM page_content WHERE page_name='scholarships'")
    row = cursor.fetchone()
    
    if row:
        data = row[0]
        if data:
            print("structured_data found!")
            parsed = json.loads(data)
            print(f"Number of scholarships: {len(parsed)}")
            print("First scholarship:", parsed[0]['title'] if parsed else 'None')
        else:
            print("structured_data is None or empty.")
    else:
        print("Page 'scholarships' not found in page_content.")

except Exception as e:
    print(f"Error: {e}")
finally:
    conn.close()
