from app import create_app, db
from app.models import PageContent
import json

app = create_app()

with app.app_context():
    print("Migrating 'What to Know' documentation...")
    
    page_name = 'what-to-know'
    page = PageContent.query.filter_by(page_name=page_name).first()
    
    if not page:
        print(f"Page '{page_name}' not found. Creating it.")
        page = PageContent(page_name=page_name, title="What to Know")
        db.session.add(page)
    
    # Existing hardcoded docs
    docs = [
        {
            "name": "African Heritage Diet",
            "description": "The African Heritage Diet Pyramid is based on scientific research that shows eating like your ancestors can help.",
            "url": "/assets/documentation/African Heritage Diet_.pdf",
            "type": "file"
        },
        {
            "name": "Canadian Specialized Schools Data Compilation",
            "description": "A report about specialized schools within Canada.",
            "url": "/assets/documentation/Canadian Specialized Schools Data_Compilation.pdf",
            "type": "file"
        },
        {
            "name": "Naturopathic Wellness",
            "description": "Dr. Ibby's 5 Step Solution to Optimal Health and Wellness for Black Women.",
            "url": "/assets/documentation/Naturopathic Wellness.pdf",
            "type": "file"
        },
        {
            "name": "Legal Aid Links and Resources",
            "description": "Legal aid links and resources for families",
            "url": "/assets/documentation/Legal Aid Links and Resources.pdf",
            "type": "file"
        },
        {
            "name": "Annual Family Strategy",
            "description": "Annual Family Strategy Template",
            "url": "/assets/documentation/anual family_strategy.pdf",
            "type": "file"
        }
    ]
    
    # Check if we should overwrite or append. Let's overwrite relevant ones or just set it if empty.
    # To be safe and ensure migration happens, we'll update the attachments.
    # We want to preserve existing attachments if they are different, but for this specific request, 
    # the user wants to manage the list, so starting with the full list is best.
    
    print(f"Updating attachments for {page_name}...")
    page.attachments = docs
    
    db.session.commit()
    print("Migration complete.")
