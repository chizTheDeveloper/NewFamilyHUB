import os
import subprocess
import json

def get_logs():
    project_id = 'familyhub-76918'
    region = 'us-central1'
    service = 'familyhub-api'
    
    cmd = [
        'gcloud', 'run', 'services', 'logs', 'read', service,
        '--project', project_id,
        '--region', region,
        '--limit', '20'
    ]
    
    result = subprocess.run(cmd, capture_output=True, text=True)
    print(result.stdout)
    if result.stderr:
        print("STDERR:", result.stderr)

if __name__ == "__main__":
    get_logs()
