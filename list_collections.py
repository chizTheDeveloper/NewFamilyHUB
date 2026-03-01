import os
import firebase_admin
from firebase_admin import credentials, firestore

def list_collections():
    key_path = "backend/app/firebase-key.json"
    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    db = firestore.client()
    collections = db.collections()
    print("Firestore Collections:")
    for col in collections:
        print(f"- {col.id}")

if __name__ == "__main__":
    list_collections()
