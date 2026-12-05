# Aswin S R - Portfolio Website (Cyber Blue theme)

## Project structure
    aswin-portfolio/
    ├── app.py                 Flask server
    ├── requirements.txt
    ├── .gitignore
    ├── templates/
    │   └── index.html         page structure and content
    └── static/
        ├── style.css          styling (all colours are variables at the top)
        ├── script.js          mobile menu, animations, contact form
        └── profile.jpg        your photo

If you add a resume, put `Aswin_SR_Resume.pdf` in `static/`.

## Run
The page uses Flask templates, so run it through Flask (opening `templates/index.html` directly will not load the CSS, JS or photo).
    pip install -r requirements.txt
    python app.py
Open http://127.0.0.1:5000

## Change the colours
Open `static/style.css` and edit the `:root` variables, e.g.
    --accent: #38bdf8;        main colour
    --accent-2: #7dd3fc;      lighter shade
    --accent-rgb: 56, 189, 248;   same colour as R, G, B (for glows)
    --bg / --card             background and card colours

Ready-made alternatives:
- Emerald:  --accent:#34d399; --accent-2:#6ee7b7; --accent-rgb:52,211,153; --glow:#06352a
- Purple:   --accent:#a78bfa; --accent-2:#c4b5fd; --accent-rgb:167,139,250; --glow:#2a1b55
- Gold:     --accent:#e8b84a; --accent-2:#f6d77a; --accent-rgb:232,184,74; --glow:#1b1830

## Before publishing
Verify internship title, ambassador roles and certificate links.
