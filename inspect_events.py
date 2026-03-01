import os
import json
from firebase_admin import credentials, firestore, initialize_app

def check_events():
    key_path = 'backend/app/firebase-key.json'
    if not os.path.exists(key_path):
        print("Key file not found")
        return

    cred = credentials.Certificate(key_path)
    try:
        app = initialize_app(cred, name='inspector')
        db = firestore.client(app)
        
        events_ref = db.collection('events')
        docs = events_ref.stream()
        
        print(f"{'ID':<25} | {'Category':<8} | {'Images':<6} | {'Title'}")
        print("-" * 80)
        
        for doc in docs:
            data = doc.to_dict()
            cat = data.get('category', 0)
            images = data.get('event_image_urls') or []
            title = data.get('title', 'No Title')
            
            print(f"{doc.id:<25} | {cat:<8} | {len(images):<6} | {title}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_events()
