import requests

LIVE_API_URL = "https://familyhub-api-811592056105.us-central1.run.app/api"

def list_events():
    url = f"{LIVE_API_URL}/admin/events"
    print(f"Fetching: {url}")
    try:
        response = requests.get(url)
        print(f"Status: {response.status_code}")
        return response.json()
    except Exception as e:
        print(f"Error: {e}")
        return []

def delete_event(event_id):
    url = f"{LIVE_API_URL}/admin/events/{event_id}"
    print(f"Testing DELETE {url}")
    try:
        response = requests.delete(url)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
        return response.status_code == 200
    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == "__main__":
    events = list_events()
    # Look for "Final Deletion Test"
    target_id = None
    for e in events:
        if "Final Deletion Test" in e.get('title', ''):
            target_id = e['id']
            print(f"Found target event: {e['title']} (ID: {target_id})")
            break
    
    if target_id:
        delete_event(target_id)
    else:
        print("Test event not found in list.")
        if events:
            print(f"First few events in list: {[e.get('title') for e in events[:5]]}")
