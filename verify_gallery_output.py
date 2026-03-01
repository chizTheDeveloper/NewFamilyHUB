import requests
import json

BASE_URL = "http://127.0.0.1:5000/api"

def verify_gallery():
    print("Fetching /gallery...")
    try:
        response = requests.get(f"{BASE_URL}/gallery")
        print(f"Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Total Events from API: {data.get('total_events')}")
            print("Gallery Item IDs:")
            for item_id, item in data.get('gallery_data', {}).items():
                print(f"- {item_id}: {item.get('event_title')} (Date: {item.get('event_date')})")
            
            with open('gallery_response.json', 'w') as f:
                json.dump(data, f, indent=2)
            print("Full response saved to gallery_response.json")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    verify_gallery()
