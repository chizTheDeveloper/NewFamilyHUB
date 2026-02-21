import os
from app import create_app
from app.extensions import db, migrate
# import models so Alembic can see them
from app.models import *  
from dotenv import find_dotenv, load_dotenv


dotenv_path = find_dotenv()
load_dotenv(dotenv_path)

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)

