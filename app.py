"""
Flask server for Aswin S R's portfolio website.

Run:
    pip install -r requirements.txt
    python app.py
Then open http://127.0.0.1:5000

Project layout:
    app.py
    templates/index.html     (page, rendered by Flask)
    static/style.css         (styles)
    static/script.js         (behaviour)
    static/profile.jpg       (your photo)
"""
import json
import os
from datetime import datetime

from flask import Flask, jsonify, render_template, request

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
MESSAGES_FILE = os.path.join(BASE_DIR, "messages.json")

# Flask serves /static/<file> automatically from the "static" folder
# and loads pages from the "templates" folder.
app = Flask(__name__, static_folder="static", template_folder="templates")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/contact", methods=["POST"])
def contact():
    """Receives the contact form and saves it to messages.json."""
    data = request.get_json(silent=True) or request.form
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"ok": False, "error": "All fields are required."}), 400
    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"ok": False, "error": "Please enter a valid email."}), 400
    if len(name) > 100 or len(email) > 150 or len(message) > 3000:
        return jsonify({"ok": False, "error": "Input is too long."}), 400

    entry = {
        "name": name,
        "email": email,
        "message": message,
        "time": datetime.now().isoformat(timespec="seconds"),
    }

    messages = []
    if os.path.exists(MESSAGES_FILE):
        try:
            with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
                messages = json.load(f)
        except (json.JSONDecodeError, OSError):
            messages = []
    messages.append(entry)
    with open(MESSAGES_FILE, "w", encoding="utf-8") as f:
        json.dump(messages, f, indent=2, ensure_ascii=False)

    return jsonify({"ok": True, "message": "Thank you! Your message has been received."})


@app.errorhandler(404)
def not_found(_):
    return "<h1>404 - Page not found</h1><a href='/'>Back to portfolio</a>", 404


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
