from app import create_app, db
from app.models import PageContent
import json

app = create_app()

volunteer_positions = [
  {
    "id": 1,
    "title": "Event & Program Coordinator",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Event & Program Coordinator is a dynamic and highly organized individual responsible for the end-to-end planning, execution, and management of various organizational events, programs, and activities. This role requires exceptional organizational skills, attention to detail, and the ability to manage multiple projects simultaneously to ensure the successful delivery of high-quality experiences.",
    "duties": [
      "Develop comprehensive event and program plans, including timelines, budgets, logistical requirements, and resource allocation",
      "Coordinate all aspects of event setup and breakdown, including venue selection, vendor management (catering, equipment, entertainment, etc.), and volunteer scheduling",
      "Manage program schedules, participant registration, and communication with all stakeholders",
      "Monitor event and program budgets, track expenses, and process invoices",
      "Conduct post-event/program evaluations, collect feedback, and prepare reports to assess success and identify areas for improvement",
      "Liaise with internal teams and external partners to ensure seamless integration and communication for all initiatives",
      "Ensure all events and programs comply with relevant regulations, safety standards, and organizational policies"
    ],
    "icon": "fas fa-calendar-alt",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  },
  {
    "id": 2,
    "title": "Communications & Content Specialist",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Communications & Content Specialist is a creative and versatile professional responsible for developing and implementing engaging communication strategies across various platforms. This role drives brand visibility, shapes public perception, and ensures consistent messaging through compelling written, visual, and multimedia content.",
    "duties": [
      "Develop and execute social media strategies, manage all social media accounts, and create engaging content (posts, stories, reels) to increase online presence and community engagement",
      "Write, edit, and proofread high-quality content for various channels, including website, blogs, newsletters, press releases, marketing materials, and internal communications",
      "Plan, capture, and edit high-quality photographs and videos for promotional, informational, and archival purposes",
      "Design visually appealing graphics, flyers, brochures, and other marketing collateral consistent with brand guidelines",
      "Maintain a content calendar to ensure timely and relevant content publication",
      "Monitor media coverage, social media trends, and audience engagement to optimize content strategies",
      "Collaborate with other teams to gather information and ensure accuracy and relevance of content",
      "Assist in developing communication campaigns and public relations efforts"
    ],
    "icon": "fas fa-bullhorn",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  },
  {
    "id": 3,
    "title": "Administrative & Operations Manager",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Administrative & Operations Manager is a linchpin of the organization, ensuring the smooth and efficient functioning of daily operations. This role provides essential administrative support, oversees human resources functions, and contributes to the overall operational effectiveness and resource management.",
    "duties": [
      "Manage daily administrative tasks, including scheduling, correspondence, and document management",
      "Oversee human resources functions such as recruitment, onboarding, and employee relations",
      "Coordinate office operations, including supply management and facility maintenance",
      "Assist in budget preparation and financial tracking",
      "Maintain organizational records and ensure compliance with policies and procedures",
      "Support executive leadership with project management and strategic initiatives",
      "Facilitate communication between departments and external stakeholders"
    ],
    "icon": "fas fa-cogs",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  },
  {
    "id": 4,
    "title": "Digital & IT Specialist",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Digital & IT Specialist is responsible for the technical infrastructure and digital presence of the organization. This role ensures the reliable operation of IT systems, manages the website, and supports the effective use of digital tools and platforms to enhance organizational efficiency and outreach.",
    "duties": [
      "Maintain and update the organization's website and digital platforms",
      "Provide technical support for staff and volunteers",
      "Manage IT infrastructure, including hardware, software, and network systems",
      "Implement cybersecurity measures and data protection protocols",
      "Develop and maintain databases and digital filing systems",
      "Support digital marketing initiatives and online engagement strategies",
      "Train staff on new technologies and digital tools"
    ],
    "icon": "fas fa-laptop-code",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  },
  {
    "id": 5,
    "title": "Financial & Fundraising Administrator",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Financial & Fundraising Administrator plays a crucial role in maintaining the organization's financial health and supporting fundraising efforts. This position ensures accurate financial record-keeping, assists with budget management, and contributes to the development and execution of fundraising strategies.",
    "duties": [
      "Manage daily financial transactions, including accounts payable and receivable, expense tracking, and bank reconciliations",
      "Assist in the preparation of annual budgets and financial forecasts",
      "Support fundraising initiatives through donor database management and campaign coordination",
      "Prepare financial reports and statements for leadership and board review",
      "Ensure compliance with financial regulations and organizational policies",
      "Coordinate with external accountants and auditors as needed",
      "Assist in grant writing and reporting activities"
    ],
    "icon": "fas fa-chart-line",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  },
  {
    "id": 6,
    "title": "Community & Volunteer Relations Lead",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Community & Volunteer Relations Lead is dedicated to fostering strong relationships within the community and building a robust volunteer base. This role involves recruiting, training, and managing volunteers, serving as a key liaison for external partnerships, and providing supportive guidance when needed to ensure positive community engagement.",
    "duties": [
      "Recruit, train, and manage volunteers across various programs and initiatives",
      "Develop and maintain relationships with community partners and stakeholders",
      "Coordinate volunteer schedules and assignments",
      "Organize volunteer appreciation events and recognition programs",
      "Serve as a liaison between the organization and external community groups",
      "Develop outreach strategies to expand community engagement",
      "Monitor and evaluate volunteer program effectiveness"
    ],
    "icon": "fas fa-handshake",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSeiR4OgoW_hp6ZdnqdRTVZhRPmDCB0ikOLMQTK1o7Lgi77KjA/viewform?usp=dialog"
  }
]

committee_positions = [
  {
    "id": 1,
    "title": "Mental Health & Wellness Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Mental Health & Wellness Committee Chair leads the strategic development and oversight of the organization's emotional wellness programs, trauma-informed care initiatives, and comprehensive family mental health services. This role ensures that all services are delivered with cultural competence and inclusivity, aligning with the organization's mission to support holistic family well-being.",
    "duties": [
      "Advise on the design, implementation, and evaluation of mental health and wellness programs",
      "Cultivate and manage partnerships with qualified therapists, counselors, and other wellness service providers",
      "Ensure all mental health services are culturally competent, inclusive, and responsive to the diverse needs of families and individuals",
      "Stay informed about best practices, emerging trends, and regulatory requirements in mental health and trauma-informed care",
      "Report committee activities and recommendations to the Board of Directors and relevant stakeholders"
    ],
    "icon": "fas fa-heartbeat",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 2,
    "title": "Education & Youth Development Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Education & Youth Development Committee Chair provides leadership for all initiatives focused on family-centered learning, literacy promotion, and youth empowerment. This role is crucial in developing impactful educational resources, fostering strategic partnerships, and measuring the effectiveness of programs to ensure positive developmental outcomes for children and families.",
    "duties": [
      "Develop family and child-focused educational resources",
      "Cultivate school and youth program partnerships",
      "Measure learning outcomes and program reach",
      "Advise on curriculum development and pedagogical approaches that align with the organization's educational goals",
      "Present committee findings and recommendations to the Board and relevant programmatic teams"
    ],
    "icon": "fas fa-graduation-cap",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 3,
    "title": "Technology & Innovation Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Technology & Innovation Committee Chair drives the organization's digital transformation and technological advancement initiatives. This role focuses on leveraging technology to enhance service delivery, improve operational efficiency, and expand the organization's reach and impact in serving immigrant families.",
    "duties": [
      "Evaluate and recommend technology solutions to improve organizational efficiency",
      "Oversee digital platform development and maintenance",
      "Advise on data management and cybersecurity best practices",
      "Lead innovation initiatives to enhance service delivery",
      "Collaborate with staff to identify technology needs and opportunities"
    ],
    "icon": "fas fa-laptop",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 4,
    "title": "Marketing, Fundraising & Community Engagement Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Marketing, Fundraising & Community Engagement Committee Chair leads strategic efforts to enhance the organization's visibility, secure sustainable funding, and build meaningful community partnerships. This role is essential for driving growth, expanding outreach, and ensuring the organization's long-term financial sustainability.",
    "duties": [
      "Develop and implement comprehensive marketing and branding strategies",
      "Lead fundraising campaigns and donor relationship management",
      "Build strategic partnerships with community organizations and stakeholders",
      "Oversee public relations and media engagement efforts",
      "Coordinate community outreach and engagement initiatives"
    ],
    "icon": "fas fa-bullhorn",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 5,
    "title": "Real Estate & Facilities Planning Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Real Estate & Facilities Planning Committee Chair provides expert guidance on the organization's current and future space requirements, including community centers, program hubs, and safe spaces. This role ensures that all facilities are safe, accessible, family-friendly, and strategically aligned with organizational growth and service expansion plans.",
    "duties": [
      "Assess current and future facility needs for organizational growth",
      "Evaluate potential real estate opportunities and space requirements",
      "Ensure facilities meet safety, accessibility, and regulatory standards",
      "Develop strategic plans for facility expansion and optimization",
      "Coordinate with architects, contractors, and facility management professionals"
    ],
    "icon": "fas fa-building",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 6,
    "title": "Human Resources & Equity Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Human Resources & Equity Committee Chair champions equitable, ethical, and effective practices in staffing, leadership, and workplace culture. This role is instrumental in developing robust HR policies, fostering an inclusive environment, and advising on strategies for talent acquisition, development, and retention for both staff and board members.",
    "duties": [
      "Review hiring, onboarding, and performance policies",
      "Develop diversity, equity, and inclusion initiatives",
      "Advise on compensation and benefits strategies",
      "Ensure compliance with employment laws and regulations",
      "Foster a positive and inclusive workplace culture"
    ],
    "icon": "fas fa-users",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 7,
    "title": "Legal & Compliance Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Legal & Compliance Committee Chair ensures the organization operates in full adherence to all applicable legal, regulatory, and ethical standards. This role provides critical oversight on governance matters, reviews essential documents, and mitigates legal risks to protect the organization's integrity and mission.",
    "duties": [
      "Review contracts, bylaws, and policies",
      "Advise on nonprofit governance and risk management",
      "Ensure compliance with legal and regulatory requirements",
      "Provide guidance on ethical standards and practices",
      "Coordinate with legal counsel when necessary"
    ],
    "icon": "fas fa-gavel",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  },
  {
    "id": 8,
    "title": "Governance & Board Development Committee Chair",
    "term": "2025–2026 (August 2025 to August 2026)",
    "description": "The Governance & Board Development Committee Chair focuses on strengthening board effectiveness, ensuring sound governance practices, and supporting the continuous development of board members. This role is vital for maintaining organizational accountability, strategic direction, and leadership excellence.",
    "duties": [
      "Develop board governance policies and procedures",
      "Coordinate board member recruitment and orientation",
      "Facilitate board development and training programs",
      "Oversee board performance evaluation processes",
      "Ensure effective board meeting management and documentation"
    ],
    "icon": "fas fa-sitemap",
    "applyLink": "https://docs.google.com/forms/d/e/1FAIpQLSe0bJ2ehirCHRmqrwLCUb_REXHBoqlWnTUZ9GHVCuE_kNflbw/viewform?usp=dialog"
  }
]

combined_data = {
    "volunteer_positions": volunteer_positions,
    "committee_positions": committee_positions
}

with app.app_context():
    page = PageContent.query.filter_by(page_name='careers').first()
    if not page:
        print("Page 'careers' not found, creating it...")
        page = PageContent(page_name='careers', title="Careers & Volunteering")
        db.session.add(page)
    
    page.structured_data = combined_data
    db.session.commit()
    print("Successfully migrated careers data to the database!")
