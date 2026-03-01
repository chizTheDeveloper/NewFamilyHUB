import firebase_admin
from firebase_admin import credentials, firestore
import os

def check_images():
    key_path = "c:/Users/chume/NewFamilyHUB/backend/app/firebase-key.json"
    cred = credentials.Certificate(key_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    db = firestore.client()
    docs = db.collection('events').stream()
    print("Event Images in Firestore:")
    found = False
    for doc in docs:
        data = doc.to_dict()
        if 'image' in data:
            print(f"- Event: {data.get('title')}, Image: {data.get('image')}")
            found = True
    if not found:
        print("No image fields found in any events.")

if __name__ == "__main__":
    check_images()
