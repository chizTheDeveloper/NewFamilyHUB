import os
from dotenv import find_dotenv, load_dotenv

dotenv_path = find_dotenv()
load_dotenv(dotenv_path)
EMAIL = os.getenv("FHUB_EMAIL")
PASSWORD = os.getenv("EMAIL_APP_PASSWORD")
DB_PASSWORD = os.getenv("DB_PASSWORD")

class Config:
    SECRET_KEY = os.getenv("APP_SECRET_KEY", "dev-fallback-secret")
    # SQLALCHEMY_DATABASE_URI = (
    #     f"mysql+pymysql://avnadmin:{DB_PASSWORD}"
    #     "@family-hub-knightp550-4ab0.l.aivencloud.com:17070"
    #     "/family_hub_db?charset=utf8mb4"
    # )
    
    # Fallback to local SQLite for development since MySQL access is denied
    basedir = os.path.abspath(os.path.dirname(__file__))
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(basedir, 'app.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    MAIL_SERVER   = 'smtp.gmail.com'
    MAIL_PORT     = 587
    MAIL_USE_TLS  = True
    MAIL_USERNAME = EMAIL
    MAIL_PASSWORD = PASSWORD
    MAIL_DEFAULT_SENDER = ('FamilyHub Foundation', EMAIL)
    USE_FIRESTORE = os.getenv("USE_FIRESTORE", "false").lower() == "true"
    