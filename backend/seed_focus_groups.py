from app import create_app
from app.extensions import db
from app.models import FocusGroup

app = create_app()

def seed_groups():
    with app.app_context():
        # Clear existing groups to avoid duplicates or inconsistent state for demo
        # db.session.query(FocusGroup).delete()
        
        # Check if groups exist, if so skip or just update?
        if FocusGroup.query.first():
            print("Groups already exist. Skipping seed.")
            return

        groups = [
            {
                "name": "Trauma & Recovery",
                "available_times": [
                    "Monday 10:30am - 11:30am",
                    "Saturday 12:00pm - 1:00pm"
                ],
                "description": "Support for trauma recovery."
            },
            {
                "name": "Parents' Circle",
                "available_times": [
                    "Tuesday 7:30pm - 8:30pm",
                    "Friday 10:30am - 11:30am"
                ],
                "description": "Support circle for parents."
            },
            {
                "name": "Couples Connect",
                "available_times": [
                    "Wednesday 10:30am - 11:30am",
                    "Thursday 7:30pm - 8:30pm",
                    "Saturday 2:00pm - 3:00pm"
                ],
                "description": "Connecting couples."
            },
            {
                "name": "Expressive Ink",
                "available_times": [
                    "Saturday 2:00pm - 3:00pm"
                ],
                "description": "Creative writing group."
            }
        ]

        for g in groups:
            new_group = FocusGroup(
                name=g["name"],
                available_times=g["available_times"],
                description=g["description"]
            )
            db.session.add(new_group)
        
        db.session.commit()
        print("Focus Groups seeded successfully.")

if __name__ == "__main__":
    seed_groups()
