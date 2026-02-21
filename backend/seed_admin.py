import sys
import os

# Add the current directory to sys.path so 'app' can be imported
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

from app import create_app
from app.models import db, Admin

app = create_app()

def seed_admin():
    with app.app_context():
        # Check if admin exists
        try:
            existing = Admin.query.filter_by(username='admin').first()
            if existing:
                print("Admin user 'admin' already exists.")
            else:
                # Create new admin
                # Note: Using plaintext password as per current route implementation (for dev)
                new_admin = Admin(
                    username='admin',
                    password='password123', 
                    pre='super' 
                )
                
                db.session.add(new_admin)
                db.session.commit()
                print("Admin user created successfully.")
            
            print("Credentials:")
            print("Username: admin")
            print("Password: password123")
            
        except Exception as e:
            print(f"Error seeding admin: {e}")

if __name__ == '__main__':
    seed_admin()
