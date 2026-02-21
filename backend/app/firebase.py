import os
from dotenv import find_dotenv, load_dotenv
import pyrebase

dotenv_path = find_dotenv()
load_dotenv(dotenv_path)
API_KEY = os.getenv("FIREBASE_API_KEY")

firebaseConfig = {
  "apiKey": API_KEY,
  "authDomain": "familyhubfoundation-d3220.firebaseapp.com",
  "projectId": "familyhubfoundation-d3220",
  "storageBucket": "familyhubfoundation-d3220.firebasestorage.app",
  "messagingSenderId": "74378086743",
  "appId": "1:74378086743:web:8cca8322cffef9480a9612",
  "measurementId": "G-68M3MPNV5R",
  "databaseURL": ""
};

firebase = pyrebase.initialize_app(firebaseConfig)

storage = firebase.storage()

if __name__ == "__main__":
    file = "app/static/newsletters/newsletter_2025-03_67fd4fb6de0a8.png"
    fb_file_path = "newsletters/2025/april.png"
    # only try if we have credentials setup in this specific script context or just wrap in try/except
    try:
        storage.child(fb_file_path).put(file)
        print("Successful!!")
    except Exception as e:
        print(f"Failed to upload: {e}")
