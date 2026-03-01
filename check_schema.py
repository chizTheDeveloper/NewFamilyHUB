import sqlite3
import os

db_path = os.path.join('backend', 'app.db')
if not os.path.exists(db_path):
    print(f"Database {db_path} not found")
else:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(events)")
    columns = cursor.fetchall()
    print("Columns in 'events' table:")
    for col in columns:
        print(col)
    conn.close()
