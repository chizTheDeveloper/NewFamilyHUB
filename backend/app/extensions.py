import os
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_mail import Mail
import firebase_admin
from firebase_admin import credentials, storage
from dotenv import find_dotenv, load_dotenv

# Load environment variables
load_dotenv(find_dotenv())

# Initialize Firebase only if credentials are available or in ADC mode
key_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
bucket = None
# Correct bucket name for this project
bucket_name = "familyhub-76918.firebasestorage.app"

print(f"DEBUG: GOOGLE_APPLICATION_CREDENTIALS={key_path}")
if not firebase_admin._apps:
    try:
        if key_path and os.path.exists(key_path):
            print(f"Initializing Firebase with key: {key_path}")
            cred = credentials.Certificate(key_path)
            firebase_admin.initialize_app(cred, options={
                "storageBucket": bucket_name
            })
        else:
            print("Firebase credentials key file not found - trying Application Default Credentials")
            firebase_admin.initialize_app(options={
                "storageBucket": bucket_name
            })
        print("Firebase initialized successfully")
    except Exception as e:
        print(f"Firebase initialization failed: {e}")
        import traceback
        traceback.print_exc()
else:
    print("Firebase already initialized.")

# Always try to get the bucket, and ensure it uses the correct name if it wasn't set
try:
    if firebase_admin._apps:
        # If bucket was not set during initial initialize_app, we specify it here
        bucket = storage.bucket(bucket_name)
        print(f"Connected to storage bucket: {bucket_name}")
except Exception as e:
    print(f"Failed to get storage bucket: {e}")
    bucket = None

from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

db = SQLAlchemy()
migrate = Migrate()
mail   = Mail()

# Initialize limiter with in-memory storage explicitly for Cloud Run compatibility
try:
    limiter = Limiter(
        key_func=get_remote_address,
        storage_uri="memory://",
    )
except Exception as e:
    print(f"Limiter initialization failed: {e}")
    # Fallback to no-op limiter or simple object if it fails
    class MockLimiter:
        def init_app(self, app): pass
        def limit(self, *args, **kwargs): return lambda x: x
    limiter = MockLimiter()
