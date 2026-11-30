# Wedding Invitation Template (Sample)

Pure HTML, CSS and JS. No build step.

## Edit the dummy data
Open `js/script.js`. Everything lives in the `CONFIG` object at the top:
couple names, date, venue, story, events, gallery, contact, hashtag.
Change the hero image in `css/style.css` (`.hero-bg`).
Replace "[Your Studio Name]" in `index.html` footer.

## Music
Add a royalty-free file at `assets/music.mp3` (or change `CONFIG.music`). It stays off until a guest taps the music button.

## RSVP
Demo mode shows a thank-you state only. To collect replies, create a form at formspree.io and paste its URL into `CONFIG.formspreeUrl`.

## Deploy on GitHub Pages
1. Create a repo and upload all files (keep `index.html` at the root).
2. Go to Settings > Pages.
3. Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute, the site is live at `https://<username>.github.io/<repo>/`.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server`.

## Showing clients
Use the three colour dots (bottom right) to preview Emerald, Burgundy and Blush themes.
