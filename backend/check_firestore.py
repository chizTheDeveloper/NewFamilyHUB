import firebase_admin
from firebase_admin import credentials, firestore
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv())
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")

if not key_path or not os.path.exists(key_path):
    print(f"Error: Credentials not found at {key_path}")
    exit(1)

cred = credentials.Certificate(key_path)
if not firebase_admin._apps:
    firebase_admin.initialize_app(cred)
db = firestore.client()

collections = ['events', 'newsletters', 'nuggets']
for coll in collections:
    docs = db.collection(coll).limit(5).stream()
    count = 0
    print(f"Collection '{coll}':")
    for doc in docs:
        print(f"  - {doc.id}: {doc.to_dict().get('title', 'No Title')}")
        count += 1
    if count == 0:
        print("  - Empty")
