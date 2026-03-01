import os
import firebase_admin
from firebase_admin import credentials, firestore
import json

def inspect_careers():
    key_path = "backend/app/firebase-key.json"
    if not os.path.exists(key_path):
        key_path = "app/firebase-key.json"
        
    if not os.path.exists(key_path):
        print(f"Key file not found: {key_path}")
        return

    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    
    db = firestore.client()
    docs = db.collection('page_content').stream()
    
    found = False
    for doc in docs:
        data = doc.to_dict()
        if data.get('page_name') == 'careers':
            found = True
            print(f"DEBUG: Found careers document ID: {doc.id}")
            print(f"Data: {json.dumps(data, indent=2, default=str)}")
            break
    
    if not found:
        print("DEBUG: 'careers' page content not found!")

if __name__ == "__main__":
    inspect_careers()
