import requests
import json
from datetime import datetime

BASE_URL = "http://localhost:5000/api/admin"

def test_event_lifecycle():
    print("Testing Event Lifecycle...")
    
    # 1. Create Event
    print("\n1. Creating event...")
    event_data = {
        'title': 'Integration Test Event',
        'content': 'Testing Firestore integration',
        'event_date': '2026-03-01',
        'category': '0'
    }
    # Using multipart/form-data as the backend expects request.form
    res = requests.post(f"{BASE_URL}/events", data=event_data)
    if res.status_code == 201:
        event_id = res.json().get('id')
        print(f"Success! Created event ID: {event_id}")
    else:
        print(f"Failed to create event: {res.status_code} {res.text}")
        return

    # 2. Get Events
    print("\n2. Fetching events...")
    res = requests.get(f"{BASE_URL}/events")
    if res.status_code == 200:
        events = res.json()
        found = any(e['id'] == event_id for e in events)
        print(f"Found created event in list: {found}")
    else:
        print(f"Failed to fetch events: {res.status_code}")

    # 3. Update Event
    print("\n3. Updating event...")
    update_data = {
        'title': 'Updated Integration Test Event'
    }
    res = requests.put(f"{BASE_URL}/events/{event_id}", data=update_data)
    if res.status_code == 200:
        print("Success! Updated event")
    else:
        print(f"Failed to update event: {res.status_code} {res.text}")

    # 4. Delete Event
    print("\n4. Deleting event...")
    res = requests.delete(f"{BASE_URL}/events/{event_id}")
    if res.status_code == 200:
        print("Success! Deleted event")
    else:
        print(f"Failed to delete event: {res.status_code} {res.text}")

if __name__ == "__main__":
    try:
        test_event_lifecycle()
    except Exception as e:
        print(f"Error during test: {e}")
