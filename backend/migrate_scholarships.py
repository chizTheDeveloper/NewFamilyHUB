from app import create_app, db
from app.models import PageContent
import json

app = create_app()

scholarships = [
  {
    "id": 1,
    "title": "ScholarshipsCanada",
    "description": "One of the most comprehensive scholarship search engines in Canada, providing access to a wide range of scholarships, bursaries, and awards.",
    "url": "http://www.scholarshipscanada.com",
    "field": "all",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 2,
    "title": "Yconic",
    "description": "An online platform that offers a personalized scholarship search tool, along with resources like student loans, budgeting tips, and career advice.",
    "url": "http://www.yconic.com",
    "field": "all",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 3,
    "title": "Ontario Student Assistance Program (OSAP)",
    "description": "OSAP provides financial aid, including grants and loans, for Ontario students. It also lists additional scholarships and bursaries.",
    "url": "http://www.ontario.ca/page/osap-ontario-student-assistance-program",
    "field": "all",
    "audience": "all",
    "scope": "ontario"
  },
  {
    "id": 4,
    "title": "Loran Scholars Foundation",
    "description": "A prestigious Canadian award offering financial support, mentorship, and access to a community of scholars.",
    "url": "http://www.loranscholar.ca",
    "field": "all",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 5,
    "title": "University Scholarships",
    "description": "Many Ontario universities offer specific scholarships. Check individual university websites (e.g., U of T, Waterloo) for merit or needs-based awards.",
    "url": "#",
    "field": "all",
    "audience": "all",
    "scope": "ontario"
  },
  {
    "id": 6,
    "title": "Schulich Leader Scholarships",
    "description": "One of Canada's most prestigious scholarships for students entering STEM (Science, Technology, Engineering, and Math) fields.",
    "url": "http://www.schulichleaders.com",
    "field": "stem",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 7,
    "title": "Canadian Scholarships",
    "description": "This site lists scholarships and bursaries available to Canadian students, including a specific section for high school scholarships.",
    "url": "http://www.canadianscholarships.ca",
    "field": "all",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 8,
    "title": "The Terry Fox Humanitarian Award Program",
    "description": "Offers scholarships to students who have demonstrated exceptional humanitarian qualities and volunteer work.",
    "url": "http://www.terryfoxawards.ca",
    "field": "arts",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 9,
    "title": "Indspire",
    "description": "Provides scholarships and awards for Indigenous students pursuing post-secondary education in Ontario and across Canada.",
    "url": "http://www.indspire.ca",
    "field": "all",
    "audience": "indigenous",
    "scope": "canada-wide"
  },
  {
    "id": 10,
    "title": "The Horatio Alger Association of Canada",
    "description": "Offers scholarships to students who have demonstrated strength in overcoming adversity and intend to pursue post-secondary education.",
    "url": "http://www.horatioalger.ca",
    "field": "all",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 11,
    "title": "Future Leaders in Technology Scholarship",
    "description": "A scholarship aimed at encouraging high school students to pursue studies in technology-related fields.",
    "url": "http://www.futureleaders.ca",
    "field": "stem",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 12,
    "title": "Canadian Federation of University Women (CFUW)",
    "description": "The CFUW offers various scholarships and awards for Canadian students, particularly focusing on women in higher education.",
    "url": "http://www.cfuw.org",
    "field": "all",
    "audience": "women",
    "scope": "canada-wide"
  },
  {
    "id": 13,
    "title": "RBC (Royal Bank of Canada) Scholarships",
    "description": "RBC offers several scholarships for students across Canada, including opportunities for those in business, leadership, and finance.",
    "url": "http://www.rbc.com/students",
    "field": "business",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 14,
    "title": "CIBC Scholarships for Indigenous Students",
    "description": "Offers scholarships to Indigenous students, supporting their education and career aspirations.",
    "url": "http://www.cibc.com",
    "field": "all",
    "audience": "indigenous",
    "scope": "canada-wide"
  },
  {
    "id": 15,
    "title": "The Kiwanis Club of Toronto",
    "description": "Kiwanis offers scholarships for high school students across Ontario, focusing on community service and leadership qualities.",
    "url": "http://www.kiwanis.org",
    "field": "all",
    "audience": "all",
    "scope": "ontario"
  },
  {
    "id": 16,
    "title": "The Ontario Trust for Student Support",
    "description": "This fund provides scholarships, awards, and bursaries to students attending Ontario universities and colleges.",
    "url": "http://www.otsf.ca",
    "field": "all",
    "audience": "all",
    "scope": "ontario"
  },
  {
    "id": 17,
    "title": "NUPGE Scholarships",
    "description": "The National Union of Public and General Employees offers scholarships for students whose families are members of the union.",
    "url": "http://www.nupge.ca",
    "field": "public-service",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 18,
    "title": "The Canadian Nurses Foundation",
    "description": "This foundation provides scholarships for students entering the field of nursing, including those in high school.",
    "url": "http://www.cnf-fiic.ca",
    "field": "nursing",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 19,
    "title": "OASBO Scholarships",
    "description": "The Ontario Association of School Business Officials provides scholarships for students interested in school business, accounting, or management.",
    "url": "http://www.oasbo.org",
    "field": "business",
    "audience": "all",
    "scope": "ontario"
  },
  {
    "id": 20,
    "title": "Ottawa Community Foundation",
    "description": "Offers a variety of scholarships and bursaries for students living in Ottawa or the surrounding region.",
    "url": "http://www.ocf-fco.ca",
    "field": "all",
    "audience": "all",
    "scope": "ottawa"
  },
  {
    "id": 21,
    "title": "BMO (Bank of Montreal) Scholarships",
    "description": "BMO offers scholarships to high school students demonstrating leadership, financial need, and academic excellence.",
    "url": "http://www.bmo.com",
    "field": "business",
    "audience": "all",
    "scope": "canada-wide"
  },
  {
    "id": 22,
    "title": "Black Foundation Community Network",
    "description": "A directory of scholarships, awards, and bursaries created to support Black students and their families pursuing post-secondary education.",
    "url": "https://bfcn.ca/scholarships/",
    "field": "all",
    "audience": "black",
    "scope": "canada-wide"
  }
]

with app.app_context():
    page = PageContent.query.filter_by(page_name='scholarships').first()
    if not page:
        print("Page 'scholarships' not found, creating it...")
        page = PageContent(page_name='scholarships')
        db.session.add(page)
    
    # Check if we should overwrite (only if empty to be safe, or just overwrite as this is a migration)
    # I'll overwrite to ensure data consistency with the previous hardcoded values
    page.structured_data = scholarships
    db.session.commit()
    print(f"Successfully migrated {len(scholarships)} scholarships to the database!")
