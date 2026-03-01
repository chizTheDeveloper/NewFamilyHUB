import requests
import json

BASE_URL = "http://127.0.0.1:5000/api"

def test_events_api():
    print("Testing /events API...")
    try:
        response = requests.get(f"{BASE_URL}/events")
        if response.status_code == 200:
            data = response.json()
            events = data.get('events', [])
            if events:
                event = events[0]
                print(f"Sample Event: {event.get('title')}")
                fields = ['id', 'title', 'content', 'summary', 'date', 'image', 'event_category']
                missing = [f for f in fields if f not in event]
                if not missing:
                    print("SUCCESS: All required fields present in /events")
                else:
                    print(f"FAILURE: Missing fields in /events: {missing}")
            else:
                print("WARNING: No events found to test.")
        else:
            print(f"FAILURE: /events returned status {response.status_code}")
    except Exception as e:
        print(f"ERROR connecting to API: {e}")

def test_gallery_api():
    print("\nTesting /gallery API...")
    try:
        response = requests.get(f"{BASE_URL}/gallery")
        if response.status_code == 200:
            data = response.json()
            gallery_data = data.get('gallery_data', {})
            if gallery_data:
                # Get first item
                item_id = list(gallery_data.keys())[0]
                item = gallery_data[item_id]
                print(f"Sample Gallery Item: {item.get('event_title')}")
                fields = ['id', 'event_title', 'event_images', 'category', 'description', 'event_date']
                missing = [f for f in fields if f not in item]
                if not missing:
                    print("SUCCESS: All required fields present in /gallery")
                else:
                    print(f"FAILURE: Missing fields in /gallery: {missing}")
            else:
                print("WARNING: No gallery items found to test.")
        else:
            print(f"FAILURE: /gallery returned status {response.status_code}")
    except Exception as e:
        print(f"ERROR connecting to API: {e}")

if __name__ == "__main__":
    test_events_api()
    test_gallery_api()
