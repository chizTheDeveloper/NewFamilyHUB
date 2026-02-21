import re
from .extensions import bucket

def strip_tags(html: str) -> str:
    """Remove all HTML tags."""
    return re.sub(r'<[^>]+>', '', html or '')

def ordinal(n: int) -> str:
    """Convert 1→1st, 2→2nd, 3→3rd, etc."""
    if 11 <= (n % 100) <= 13:
        suffix = 'th'
    else:
        suffix = {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')
    return f"{n}{suffix}"
ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx'}

def allowed_file(filename):
    return (
        '.' in filename and
        filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS
    )

