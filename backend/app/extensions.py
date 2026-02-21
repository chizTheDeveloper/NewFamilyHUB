import os
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_mail import Mail
import firebase_admin
from firebase_admin import credentials, storage

# Initialize Firebase only if credentials are available
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
bucket = None

if key_path and os.path.exists(key_path):
    try:
        cred = credentials.Certificate(key_path)
        firebase_admin.initialize_app(cred, {
            "storageBucket": "familyhubfoundation-d3220.firebasestorage.app"
        })
        bucket = storage.bucket()
        print("Firebase initialized successfully")
    except Exception as e:
        print(f"Firebase initialization failed: {e}")
        bucket = None
else:
    print("Firebase credentials not found - running without Firebase storage")

db = SQLAlchemy()
migrate = Migrate()
mail   = Mail()
