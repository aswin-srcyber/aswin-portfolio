# Aswin S R - Portfolio Website (Cyber Blue theme)

## Files
- index.html   - page structure and content
- style.css    - styling (all colours are variables at the top)
- script.js    - mobile menu, animations, contact form
- app.py       - optional Flask server
- profile.jpg  - your photo
- requirements.txt

Add your resume as `Aswin_SR_Resume.pdf` in this folder (used by the Resume button).

## Run without Python
Double-click `index.html` (or use VS Code "Live Server").

## Run with Flask
    pip install -r requirements.txt
    python app.py
Open http://127.0.0.1:5000

## Change the colours
Open `style.css` and edit the `:root` variables, e.g.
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
