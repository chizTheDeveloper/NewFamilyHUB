import os
import firebase_admin
from firebase_admin import credentials, firestore

def list_titles_dates():
    key_path = "backend/app/firebase-key.json"
    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    db = firestore.client()
    docs = db.collection('events').stream()
    print("Firestore Events Summary:")
    for doc in docs:
        d = doc.to_dict()
        print(f"ID: {doc.id} | Title: {d.get('title')} | Date: {d.get('event_date')}")

if __name__ == "__main__":
    list_titles_dates()
