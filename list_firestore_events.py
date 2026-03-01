import firebase_admin
from firebase_admin import credentials, firestore
import os

def list_events():
    project_id = 'familyhub-76918'
    if not firebase_admin._apps:
        firebase_admin.initialize_app(options={'projectId': project_id})
    
    db = firestore.client()
    events_ref = db.collection('events')
    docs = events_ref.stream()
    
    print(f"--- Events in Firestore (Project: {project_id}) ---")
    for doc in docs:
        data = doc.to_dict()
        print(f"ID: {doc.id}")
        print(f"Title: {data.get('title')}")
        print(f"Date: {data.get('event_date')}")
        print(f"Image: {data.get('image')}")
        print(f"Image URL: {data.get('image_url')}")
        print("-" * 20)

if __name__ == "__main__":
    list_events()
