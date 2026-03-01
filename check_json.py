import requests
import json

BASE_URL = "http://localhost:5000/api"

def check_json_structure():
    print("Checking JSON Structure...")
    try:
        res = requests.get(f"{BASE_URL}/events")
        if res.status_code == 200:
            data = res.json()
            events = data.get('events', [])
            if not events:
                print("No events found to check.")
                return
            
            first_event = events[0]
            print(f"Structure of first event '{first_event.get('title')}':")
            # print(json.dumps(first_event, indent=2))
            
            # Check for critical fields the frontend needs
            required_fields = ['id', 'title', 'date', 'image', 'event_category']
            missing = [f for f in required_fields if f not in first_event]
            
            if missing:
                print(f"FAILED: Missing fields: {missing}")
            else:
                print("SUCCESS: All required fields present.")
                print(f"Date: {first_event.get('date')}")
        else:
            print(f"Failed: {res.status_code}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_json_structure()
