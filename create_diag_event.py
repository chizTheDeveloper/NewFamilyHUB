import requests

BASE_URL = "http://localhost:5000/api/admin"

def create_diagnostic_event():
    print("Creating Diagnostic Event...")
    data = {
        'title': 'DIAGNOSTIC EVENT',
        'event_date': '2026-03-01',
        'content': 'This is a diagnostic event to check data storage.',
        'category': '0'
    }
    try:
        res = requests.post(f"{BASE_URL}/events", data=data)
        if res.status_code == 201:
            print(f"Success! Created event. Response: {res.json()}")
        else:
            print(f"Failed: {res.status_code} {res.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    create_diagnostic_event()
