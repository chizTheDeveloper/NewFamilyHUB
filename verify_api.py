import requests
import json

try:
    response = requests.get('http://localhost:5000/api/pages/scholarships')
    if response.status_code == 200:
        data = response.json()
        print(f"Page Title: {data.get('title')}")
        structured = data.get('structured_data', [])
        print(f"Scholarships count: {len(structured)}")
        if len(structured) > 0:
            print(f"First scholarship: {structured[0]['title']}")
    else:
        print(f"Error: Status code {response.status_code}")
except Exception as e:
    print(f"Exception: {e}")
