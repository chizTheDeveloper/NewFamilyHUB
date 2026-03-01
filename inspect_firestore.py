import os
import firebase_admin
from firebase_admin import credentials, firestore

def list_firestore_events():
    key_path = "backend/app/firebase-key.json"
    if not os.path.exists(key_path):
        print(f"Key file not found: {key_path}")
        return

    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    
    db = firestore.client()
    docs = db.collection('events').stream()
    
    print("Listing Firestore Events:")
    count = 0
    for doc in docs:
        count += 1
        data = doc.to_dict()
        print(f"\nID: {doc.id}")
        for k, v in data.items():
            print(f"  {k}: {v} ({type(v)})")
    
    if count == 0:
        print("No documents found in 'events' collection.")

if __name__ == "__main__":
    list_firestore_events()
