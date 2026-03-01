from app import create_app
from app.models import PageContent

def list_sql_pages():
    app = create_app()
    with app.app_context():
        pages = PageContent.query.all()
        print("SQL Page Content Summary:")
        for p in pages:
            print(f"Page Name: {p.page_name} | Title: {p.title}")
            if p.page_name == 'careers':
                print(f"  Structured Data Present: {bool(p.structured_data)}")
                if p.structured_data:
                    print(f"  Volunteer Positions: {len(p.structured_data.get('volunteer_positions', []))}")
                    print(f"  Committee Positions: {len(p.structured_data.get('committee_positions', []))}")

if __name__ == "__main__":
    list_sql_pages()
