import firebase_admin
from firebase_admin import credentials, firestore
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv())
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
print(f"Key path: {key_path}")
print(f"File exists: {os.path.exists(key_path) if key_path else 'N/A'}")

cred = credentials.Certificate(key_path)
firebase_admin.initialize_app(cred)
db = firestore.client()
print("Success! Firebase and Firestore initialized.")
