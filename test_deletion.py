import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_delete_event(event_id):
    url = f"{BASE_URL}/admin/events/{event_id}"
    print(f"Testing DELETE {url}")
    response = requests.delete(url)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")

def list_events():
    url = f"{BASE_URL}/admin/events"
    response = requests.get(url)
    return response.json()

if __name__ == "__main__":
    # 1. List events to find an ID
    events = list_events()
    if events:
        # Sort by date and pick the latest one to delete (safest for testing)
        target = events[0]
        print(f"Found event to delete: {target['title']} (ID: {target['id']})")
        test_delete_event(target['id'])
    else:
        print("No events found to test deletion.")
