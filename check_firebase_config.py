import firebase_admin
from firebase_admin import credentials, storage, firestore
import os

def check_firebase():
    print("Checking Firebase config...")
    # Initialize without explicit cert to test ADC (like in Cloud Run)
    try:
        if not firebase_admin._apps:
            firebase_admin.initialize_app()
        
        db = firestore.client()
        print("Firestore client initialized successfully.")
        
        # Test Firestore write/read
        test_doc = db.collection('test').document('connectivity_test')
        test_doc.set({'status': 'ok', 'timestamp': firestore.SERVER_TIMESTAMP})
        print("Firestore write test successful.")
        
        # Check Storage
        # Try to guess bucket name if not provided
        project_id = os.getenv('GOOGLE_CLOUD_PROJECT', 'familyhub-76918')
        print(f"Project ID: {project_id}")
        
        # Common bucket patterns
        patterns = [
            f"{project_id}.appspot.com",
            f"{project_id}.firebasestorage.app",
        ]
        
        for p in patterns:
            try:
                bucket = storage.bucket(p)
                print(f"Checking bucket: {p}")
                # Try to list blobs (even if empty)
                list(bucket.list_blobs(max_results=1))
                print(f"Successfully connected to bucket: {p}")
                return p
            except Exception as e:
                print(f"Failed to connect to {p}: {e}")
                
    except Exception as e:
        print(f"Firebase error: {e}")
    return None

if __name__ == "__main__":
    check_firebase()
