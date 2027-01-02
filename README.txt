Autism Learning Map: Tile Guides (PWA)

Files: index.html, stories.js, cards.js, concepts.js, manifest.webmanifest, sw.js, icons/

A PWA must be served over HTTPS (localhost also works for testing). Opening index.html from a folder will work as a normal page but will not install.

Easiest ways to host (free):
1. Netlify Drop: go to app.netlify.com/drop and drag this whole folder in.
2. GitHub Pages: upload these files to a repository, then Settings > Pages > deploy from the main branch.
3. Test locally: in this folder run  python3 -m http.server 8000  and open http://localhost:8000

Install:
- Android (Chrome): menu > Install app.
- iPhone/iPad (Safari): Share > Add to Home Screen.
- Desktop (Chrome/Edge): install icon in the address bar.

After the first visit it works offline. Progress levels are saved on that device and browser only.
This package uses cache learning-map-v41. Only when you ship further changes, bump CACHE in sw.js to v42.

Updates: when you upload new files, people who already installed the app see an
"Update available. Tap to refresh." bar at the top. Bump the CACHE name in sw.js each time.
