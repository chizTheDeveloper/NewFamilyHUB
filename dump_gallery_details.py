import os
import json
import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime

class DateTimeEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, datetime):
            return obj.isoformat()
        return super().default(obj)

def dump_gallery_events():
    key_path = 'backend/app/firebase-key.json'
    cred = credentials.Certificate(key_path)
    try:
        if not firebase_admin._apps:
            app = firebase_admin.initialize_app(cred, name='inspector_details_2')
        else:
            try:
                app = firebase_admin.get_app('inspector_details_2')
            except ValueError:
                app = firebase_admin.initialize_app(cred, name='inspector_details_2')
        
        db = firestore.client(app)
        
        ids = ['21XgqDzEZL0AgitmYkDH', '5']
        
        results = {}
        for doc_id in ids:
            doc = db.collection('events').document(doc_id).get()
            if doc.exists:
                results[doc_id] = doc.to_dict()
            else:
                results[doc_id] = "NOT FOUND"
        
        with open('inspect_details_v2.json', 'w', encoding='utf-8') as f:
            f.write(json.dumps(results, indent=2, cls=DateTimeEncoder))
            print("Successfully written details to inspect_details_v2.json")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    dump_gallery_events()
