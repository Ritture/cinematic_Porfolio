# Ritesh Mishra | Mobile Developer
Portfolio source, version 7. No build or npm installation required.

## Run on Windows
Extract the ZIP. Open PowerShell in the folder containing dist. With Python 3 installed, run

    py -m http.server 8000 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C to stop.
On macOS or Linux replace py with python3. You can also serve dist with VS Code Live Server.
Use a local server so the browser can load the games' JavaScript modules.

## Edit
- dist/index.html, film.js, route.js and sunset.webp contain the intro and journey.
- dist/classic.html, style.css and app.js contain the main portfolio.
- dist/room.js, room.css, boards.js and chess.js power Chess and Ludo.
- dist/resume.html contains the printable resume.

## Host
Publish the contents of dist on any static host. The .openai/hosting.json file identifies the original Sites project and is unnecessary for other hosts. Keep the included licenses with the assets and code.
