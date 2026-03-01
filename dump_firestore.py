import firebase_admin
from firebase_admin import credentials, firestore
import json
import os

def dump_events():
    key_path = "backend/app/firebase-key.json"
    if not os.path.exists(key_path):
        # Try ADC
        if not firebase_admin._apps:
            firebase_admin.initialize_app(options={'projectId': 'familyhub-76918'})
    else:
        cred = credentials.Certificate(key_path)
        if not firebase_admin._apps:
            firebase_admin.initialize_app(cred)
    
    db = firestore.client()
    events = []
    docs = db.collection('events').stream()
    
    for doc in docs:
        data = doc.to_dict()
        data['id'] = doc.id
        # Convert datetime objects to string for JSON serialization
        for k, v in data.items():
            if hasattr(v, 'isoformat'):
                data[k] = v.isoformat()
        events.append(data)
    
    with open('firestore_dump.json', 'w') as f:
        json.dump(events, f, indent=2)
    
    print(f"Dumped {len(events)} events to firestore_dump.json")

if __name__ == "__main__":
    dump_events()
