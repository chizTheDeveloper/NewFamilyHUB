import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'backend', 'app.db')
print(f"Checking DB at: {DB_PATH}")

if not os.path.exists(DB_PATH):
    print("DB file not found!")
    exit(1)

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

try:
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    print("Tables:", [t[0] for t in tables])

    if ('page_content',) in tables:
        print("Table 'page_content' exists.")
        cursor.execute("PRAGMA table_info(page_content)")
        columns = cursor.fetchall()
        print("Columns in page_content:")
        for col in columns:
            print(col)
    else:
        print("Table 'page_content' DOES NOT exist.")

except Exception as e:
    print(f"Error: {e}")
finally:
    conn.close()
