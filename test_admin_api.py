import requests
import json

BASE_URL = "http://localhost:5000/api/admin"

def test_admin_events():
    print("Testing Admin Events API...")
    try:
        res = requests.get(f"{BASE_URL}/events")
        if res.status_code == 200:
            events = res.json()
            print(f"Success! Found {len(events)} events in Admin.")
            for e in events:
                print(f"- {e.get('title')} ({e.get('date')}) | ID: {e.get('id')}")
        else:
            print(f"Failed: {res.status_code} {res.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_admin_events()
