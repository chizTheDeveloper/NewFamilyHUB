from flask import Flask, send_from_directory, render_template
from flask_cors import CORS
from .extensions import db, migrate, mail
from .main.routes import api_bp
import os

def create_app():
    # Get the absolute path to the React build directory
    build_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../frontend/build'))

    app = Flask(__name__,
                instance_relative_config=False,
                static_folder=None,  # Disable default static folder
                template_folder=None)  # Disable default template folder
    app.config.from_object("config.Config")

    # Enable CORS for all routes
    CORS(app, origins=[
        "http://localhost:3000", 
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:5173",
        "https://familyhub-76918.web.app",
        "https://familyhub-76918.firebaseapp.com",
        "https://familyhubfoundation.org"
    ], methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], allow_headers=['Content-Type', 'Authorization'])

    # initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    mail.init_app(app)
    from .extensions import limiter
    limiter.init_app(app)

    # register the API blueprint
    app.register_blueprint(api_bp)
    
    from .main.admin_routes import admin_bp
    app.register_blueprint(admin_bp)

    # Serve React static files
    @app.route('/static/<path:filename>')
    def serve_static(filename):
        return send_from_directory(os.path.join(build_dir, 'static'), filename)

    # Serve React assets
    @app.route('/assets/<path:filename>')
    def serve_assets(filename):
        return send_from_directory(os.path.join(build_dir, 'assets'), filename)

    # Serve React App for all other routes (SPA fallback)
    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def serve_react_app(path):
        # Don't intercept API routes
        if path.startswith('api/'):
            return "API route not found", 404

        # For all other routes, serve the React app
        return send_from_directory(build_dir, 'index.html')

    return app
