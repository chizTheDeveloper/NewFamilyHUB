from app import create_app, db
from app.models import PageContent
from sqlalchemy import text

app = create_app()

with app.app_context():
    print("Creating page_content table...")
    try:
        db.create_all()
        print("Tables created successfully.")
        
        # Pre-populate specific pages if they don't exist
        pages = ['what-to-know', 'scholarships', 'tutoring']
        for p_name in pages:
            existing = PageContent.query.filter_by(page_name=p_name).first()
            if not existing:
                print(f"Creating default content for {p_name}...")
                new_page = PageContent(
                    page_name=p_name,
                    title=p_name.replace('-', ' ').title(),
                    content=f"<p>Welcome to the {p_name.replace('-', ' ')} page.</p>",
                    attachments=[]
                )
                db.session.add(new_page)
        
        db.session.commit()
        print("Default pages initialized.")
        
    except Exception as e:
        print(f"Error: {e}")
