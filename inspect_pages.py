import os
import firebase_admin
from firebase_admin import credentials, firestore

def inspect_page_content():
    key_path = "backend/app/firebase-key.json"
    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    db = firestore.client()
    docs = db.collection('page_content').stream()
    print("Page Content Collection:")
    for doc in docs:
        d = doc.to_dict()
        print(f"ID: {doc.id} | Page Name: {d.get('page_name')} | Title: {d.get('title')}")
        if d.get('page_name') == 'careers':
            print(f"  Structured Data Present: {'structured_data' in d}")
            if 'structured_data' in d:
                sd = d['structured_data']
                print(f"  Volunteer Positions: {len(sd.get('volunteer_positions', []))}")
                print(f"  Committee Positions: {len(sd.get('committee_positions', []))}")

if __name__ == "__main__":
    inspect_page_content()
