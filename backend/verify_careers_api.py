import requests
import json

try:
    response = requests.get('http://localhost:5000/api/pages/careers')
    if response.status_code == 200:
        data = response.json()
        print("API Response Status: 200 OK")
        
        if 'structured_data' in data:
            sd = data['structured_data']
            v_count = len(sd.get('volunteer_positions', []))
            c_count = len(sd.get('committee_positions', []))
            print(f"Volunteer Positions: {v_count}")
            print(f"Committee Positions: {c_count}")
            
            if v_count > 0 and c_count > 0:
                print("SUCCESS: Data structure verified.")
            else:
                print("WARNING: Data structure found but lists are empty.")
        else:
            print("FAILURE: 'structured_data' not found in response.")
            print(data.keys())
    else:
        print(f"FAILURE: API returned status {response.status_code}")
        print(response.text)

except Exception as e:
    print(f"ERROR: {e}")
