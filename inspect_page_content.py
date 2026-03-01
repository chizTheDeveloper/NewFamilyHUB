import os
import firebase_admin
from firebase_admin import credentials, firestore
import json

def inspect_page_content():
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
    
    print("Listing Firestore Page Content:")
    count = 0
    for doc in docs:
        count += 1
        data = doc.to_dict()
        print(f"\nID: {doc.id}")
        print(f"  page_name: {data.get('page_name')} ({type(data.get('page_name'))})")
        print(f"  title: {data.get('title')} ({type(data.get('title'))})")
        sd = data.get('structured_data')
        print(f"  structured_data type: {type(sd)}")
        if isinstance(sd, str):
            print(f"  structured_data (string): {sd}")
            try:
                parsed = json.loads(sd)
                print(f"  structured_data (parsed): {parsed}")
            except:
                print("  structured_data is NOT valid JSON string")
        else:
            print(f"  structured_data: {sd}")
    
    if count == 0:
        print("No documents found in 'page_content' collection.")

if __name__ == "__main__":
    inspect_page_content()
