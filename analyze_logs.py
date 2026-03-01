import subprocess
import json

def fetch_logs():
    project_id = "familyhub-76918"
    service = "familyhub-api"
    region = "us-central1"
    
    # Use gcloud logging read to get the raw entries
    filter_str = f'resource.type="cloud_run_revision" AND resource.labels.service_name="{service}" AND timestamp>="2026-02-27T03:55:00Z"'
    
    cmd = [
        "gcloud", "logging", "read",
        filter_str,
        "--project", project_id,
        "--limit", "100",
        "--format", "json"
    ]
    
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print("Error fetching logs:", result.stderr)
        return

    entries = json.loads(result.stdout)
    for entry in entries:
        ts = entry.get('timestamp')
        payload = entry.get('textPayload') or entry.get('jsonPayload')
        status = entry.get('httpRequest', {}).get('status')
        print(f"[{ts}] Status: {status}")
        print(payload)
        print("-" * 20)

if __name__ == "__main__":
    fetch_logs()
