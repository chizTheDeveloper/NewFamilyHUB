import os
import json
import firebase_admin
from firebase_admin import credentials, firestore

def check_events():
    key_path = 'backend/app/firebase-key.json'
    if not os.path.exists(key_path):
        print("Key file not found")
        return

    cred = credentials.Certificate(key_path)
    try:
        if not firebase_admin._apps:
            app = firebase_admin.initialize_app(cred, name='inspector_final')
        else:
            try:
                app = firebase_admin.get_app('inspector_final')
            except ValueError:
                app = firebase_admin.initialize_app(cred, name='inspector_final')
        
        db = firestore.client(app)
        
        events_ref = db.collection('events')
        docs = events_ref.stream()
        
        results = []
        results.append(f"{'ID':<25} | {'Category':<8} | {'Images':<6} | {'Title'}")
        results.append("-" * 80)
        
        for doc in docs:
            data = doc.to_dict()
            cat = data.get('category', 0)
            images = data.get('event_image_urls') or []
            title = data.get('title', 'No Title')
            
            results.append(f"{doc.id:<25} | {cat:<8} | {len(images):<6} | {title}")
            
        with open('inspect_results_v2.txt', 'w', encoding='utf-8') as f:
            f.write('\n'.join(results))
            print("Successfully written results to inspect_results_v2.txt")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_events()
