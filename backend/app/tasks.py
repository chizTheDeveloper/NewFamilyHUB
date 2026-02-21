import os
import json
import logging
from google.cloud import tasks_v2
from flask import current_app
from app.email_helpers import send_job_application_email_logic, send_volunteer_email_logic, send_focus_group_email_logic, send_join_us_email_logic, send_contact_us_email_logic

# Load your .env before anything else
from dotenv import load_dotenv
load_dotenv()

PROJECT_ID = os.getenv('GCP_PROJECT_ID')
LOCATION   = os.getenv('CLOUD_TASKS_LOCATION', 'us-central1')
QUEUE      = os.getenv('CLOUD_TASKS_QUEUE', 'email-queue')

# In Flask you can also check app.config['ENV'] or app.debug,
# but this works fine if you reliably set FLASK_ENV=development
USE_DIRECT = os.getenv("FLASK_ENV") == "development"

TASK_LOGIC_MAP = {
    "/tasks/send-job-application-email": send_job_application_email_logic,
    "/tasks/send-volunteer-email":       send_volunteer_email_logic,
    "/tasks/send-join-us-email":         send_join_us_email_logic,
    "/tasks/send-focus-group-email":     send_focus_group_email_logic,
    "/tasks/send-contact-us-email":      send_contact_us_email_logic,
}

# Initialize client only if not in direct mode and credentials are available
client = None
if not USE_DIRECT:
    try:
        client = tasks_v2.CloudTasksClient()
        print("Google Cloud Tasks client initialized successfully")
    except Exception as e:
        print(f"Failed to initialize Google Cloud Tasks client: {e}")
        print("Running in direct mode instead")
        # Fall back to direct mode if Cloud Tasks initialization fails
        client = None

def enqueue_email_task(task_path: str, payload: dict):
    """
    Enqueue an HTTP task to POST `payload` to your app's task endpoint.
    In development (USE_DIRECT) it POSTs directly to localhost instead.
    """
    try:
        if USE_DIRECT or client is None:
            # Hit your local Flask server directly
            fn = TASK_LOGIC_MAP.get(task_path)
            if not fn:
                logging.error(f"No direct‐mode logic for {task_path}")
                return
            # Extract the single argument name expected by fn
            # e.g. {'applicant_id': 123} → fn(123)
            key, val = next(iter(payload.items()))
            try:
                fn(val)
                logging.debug(f"Directly ran {fn.__name__}({val})")
            except Exception as e:
                logging.exception(f"Error running {fn.__name__} in direct mode")
            return
            
            # send_job_application_email_logic(payload['applicant_id'])
            # return

        parent = client.queue_path(PROJECT_ID, LOCATION, QUEUE)
        # Use App Engine–specific helper instead of generic HTTP
        task = {
            "app_engine_http_request": {  
                "http_method": tasks_v2.HttpMethod.POST,
                # This is the _relative_ URI within your service
                "relative_uri": task_path,     
                # Attach an OIDC token so only your App Engine service account can call it
                "oidc_token": {
                    "service_account_email": f"{PROJECT_ID}@appspot.gserviceaccount.com"
                }
            },
            "body": json.dumps(payload).encode("utf-8")
        }
        response = client.create_task(request={"parent": parent, "task": task})
        logging.info(f"Enqueued task {response.name}")
    except Exception as e:
        # Log and (optionally) re-raise or handle retry
        logging.error(f"Failed to enqueue task for {task_path}: {e}", exc_info=True)
        if USE_DIRECT:
            # In dev, maybe fall back to synchronous handling or alert dev
            raise
