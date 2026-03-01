import firebase_admin
from firebase_admin import credentials, storage
import os

def find_bucket():
    project_id = 'familyhub-76918'
    key_path = "c:/Users/chume/NewFamilyHUB/backend/app/firebase-key.json"
    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred, options={'projectId': project_id})
    
    # Try common patterns
    patterns = [
        f"{project_id}.appspot.com",
        f"{project_id}.firebasestorage.app",
        "familyhubfoundation-d3220.appspot.com",
        "familyhubfoundation-d3220.firebasestorage.app"
    ]
    
    for p in patterns:
        try:
            print(f"Testing bucket: {p}")
            bucket = storage.bucket(p)
            # Try to list to verify access
            list(bucket.list_blobs(max_results=1))
            print(f"SUCCESS: Found accessible bucket: {p}")
            return p
        except Exception as e:
            print(f"Failed {p}: {e}")
    return None

if __name__ == "__main__":
    find_bucket()
