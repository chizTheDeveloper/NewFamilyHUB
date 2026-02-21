from flask import Blueprint, render_template
from ..models import Event
from ..utils import strip_tags, ordinal

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def home():
    return render_template('index.html')

@main_bp.route('/about')
def about():
    return render_template('about.html')

@main_bp.route('/events')
def events():
    rows = Event.query.order_by(Event.event_date.desc()).all()
    is_upcoming = is_past = 0
    processed = []

    for ev in rows:
        # skip “past” or “upcoming” placeholders and set flags
        if ev.category < 2:
            if ev.category > 0:
                is_upcoming = 12
            else:
                is_past = 12
            continue

        # clean up image path
        img = (ev.image or '').replace('../', '')
        if len(img) < 5:
            img = 'docs/fhub.jpg'

        # format date like “Monday 5th, May 2025 @ 14:30”
        dt = ev.event_date
        formatted = (
            f"{dt:%A} {ordinal(dt.day)}, {dt:%B} {dt:%Y}"
            f" @ {dt:%H}:{dt:%M}"
        )

        # strip HTML tags and truncate content
        txt = strip_tags(ev.content)
        if len(txt) > 250:
            txt = txt[:250] + "…"

        processed.append({
            'id'             : ev.id,
            'title'          : ev.title,
            'event_category' : ev.event_category,
            'image'          : img,
            'event_date'     : formatted,
            'content'        : txt
        })

    return render_template(
        'events.html',
        events=processed,
        is_upcoming=is_upcoming,
        is_past=is_past
    )
