import os
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_mail import Mail
import firebase_admin
from firebase_admin import credentials, storage
from dotenv import find_dotenv, load_dotenv

# Load environment variables
load_dotenv(find_dotenv())

# Initialize Firebase only if credentials are available
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
bucket = None

if key_path and os.path.exists(key_path):
    print(f"Initializing Firebase with key: {key_path}")
    try:
        if not firebase_admin._apps:
            print("Calling initialize_app...")
            cred = credentials.Certificate(key_path)
            firebase_admin.initialize_app(cred, {
                "storageBucket": "familyhub-76918.firebasestorage.app"
            })
            print("Firebase initialized successfully")
        else:
            print("Firebase already initialized.")
        bucket = storage.bucket()
    except Exception as e:
        print(f"Firebase initialization failed: {e}")
        import traceback
        traceback.print_exc()
        bucket = None
else:
    print("Firebase credentials not found - running without Firebase storage")

from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

db = SQLAlchemy()
migrate = Migrate()
mail   = Mail()
limiter = Limiter(key_func=get_remote_address)
