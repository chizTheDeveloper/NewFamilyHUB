# FamilyHUB Foundation Website

A modern web application built with React frontend and Flask API backend, designed to support immigrant families in Canada.

## 🏗️ Architecture

This project uses a **separated frontend and backend architecture**:

- **Frontend**: React with Vite, Tailwind CSS, and modern JavaScript
- **Backend**: Flask API server with PostgreSQL database
- **Deployment**: Frontend and backend can be deployed independently

```
┌─────────────────────┐    ┌─────────────────────┐
│   React Frontend    │    │   Flask Backend     │
│  (localhost:3003)   │◄──►│ (localhost:5000)    │
│                     │    │                     │
│ • React Components  │    │ • REST API          │
│ • Tailwind CSS      │    │ • Database Models   │
│ • React Router      │    │ • Email Services    │
│ • API Integration   │    │ • File Storage      │
└─────────────────────┘    └─────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/FamilyHubFoundation/familyhub-website.git
   cd familyhub-website
   ```

2. **Set up Python virtual environment**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. **Install Python dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database and email settings
   ```

5. **Initialize database**
   ```bash
   flask db upgrade
   ```

6. **Run the Flask API server**
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Install Node.js dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API URL
   ```

3. **Run the React development server**
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3003`

## 📁 Project Structure

```
familyhub-website/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   └── App.js          # Main application component
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
│
├── backend/                 # Flask API backend
│   ├── app/
│   │   ├── main/           # Main blueprint with API routes
│   │   ├── models.py       # Database models
│   │   ├── extensions.py   # Flask extensions
│   │   └── __init__.py     # App factory
│   ├── migrations/         # Database migrations
│   └── requirements.txt    # Backend dependencies
│
├── app/                    # Legacy Flask app (being phased out)
└── README.md              # This file
```

## 🔌 API Endpoints

The Flask backend provides the following API endpoints:

### Core Endpoints
- `GET /api/health` - Health check
- `GET /api/site-info` - Basic site information

### Content Endpoints
- `GET /api/events` - Get upcoming events
- `GET /api/gallery` - Get event gallery
- `GET /api/newsletters` - Get latest newsletters
- `GET /api/nuggets` - Get Expressive Ink content
- `GET /api/focus-groups` - Get available focus groups

### Form Endpoints
- `POST /api/contact_us` - Submit contact form
- `POST /api/apply` - Submit job application
- `POST /api/focus-group` - Submit focus group registration

## 🎨 Frontend Features

### Pages
- **Home** - Landing page with hero section and overview
- **About** - Organization information, mission, and team
- **Events** - Upcoming and past events
- **Gallery** - Event photo galleries
- **Resources** - Educational content and support materials
  - Blogs/Newsletter
  - What To Know (newcomer guide)
  - Tutoring services
  - Scholarships
  - Family Vitals (check-in resources)
  - Moms with Teens support group
  - References (Canadian resources)
- **Get Involved** - Volunteer and participation opportunities
- **Contact** - Contact forms and information

### Components
- **Header** - Navigation with responsive dropdown menus
- **Footer** - Site links and contact information
- **Forms** - Contact, volunteer, and application forms
- **Cards** - Event, newsletter, and content cards

## 🛠️ Development

### Adding New Pages

1. **Create React component** in `frontend/src/pages/`
2. **Add route** in `frontend/src/App.js`
3. **Update navigation** in `frontend/src/components/Header.js`
4. **Add API endpoint** if needed in `backend/app/main/routes.py`

### Database Changes

1. **Modify models** in `backend/app/models.py`
2. **Generate migration**
   ```bash
   cd backend
   flask db migrate -m "Description of changes"
   ```
3. **Apply migration**
   ```bash
   flask db upgrade
   ```

## 🚀 Deployment

### Frontend Deployment
The React frontend can be deployed to any static hosting service:

```bash
cd frontend
npm run build
# Deploy the 'build' folder to your hosting service
```

### Backend Deployment
The Flask API can be deployed to any Python hosting service:

```bash
cd backend
# Set production environment variables
# Deploy using your preferred method (Heroku, AWS, etc.)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email fhubfoundation@gmail.com or create an issue in this repository.
