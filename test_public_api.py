import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_public_events():
    print("Testing Public Events API...")
    try:
        res = requests.get(f"{BASE_URL}/events")
        if res.status_code == 200:
            data = res.json()
            events = data.get('events', [])
            print(f"Success! Found {len(events)} events.")
            for e in events:
                print(f"- {e.get('title')} ({e.get('date', 'MISSING DATE')})")
        else:
            print(f"Failed: {res.status_code} {res.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_public_events()
