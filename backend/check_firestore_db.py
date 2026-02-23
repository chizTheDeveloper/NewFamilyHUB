import firebase_admin
from firebase_admin import credentials, firestore
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv())
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")

try:
    cred = credentials.Certificate(key_path)
    firebase_admin.initialize_app(cred)
    db = firestore.client()
    # Try a test write
    print("Attempting test write...")
    db.collection('test_migration').document('test_doc').set({'test': True})
    print("Test write successful!")
    # Try to list collections as a test
    collections = db.collections()
    print("Available collections:")
    for col in collections:
        print(f" - {col.id}")
except Exception as e:
    print(f"Error: {e}")
