# Orbit Meet

A clean, modern video meeting app that runs in the browser.

## Features
- Start a new meeting in one click, or join with a code or link
- Lobby with camera preview, mic level meter and name entry
- Multi-person HD video and audio (up to 12 people)
- Mute / unmute, camera on / off (Ctrl+D, Ctrl+E)
- Screen sharing
- In-meeting chat (supports Arabic and links)
- People list with mic / camera / hand status
- Raise hand, emoji reactions, speaking indicator, focus (double-click a tile)
- Meeting timer, invite-link copy, works on phones too

## Run it on your computer
1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:3000 in Chrome, Edge, Firefox or Safari.
4. Click **New meeting**, then open the same link in a second tab to see a call.

## Use it with other people
Browsers only allow the camera on `https://` addresses (or `localhost`).
To meet with people on other devices, put the app online, for example:
- **Render.com** (free): create a "Web Service" from this folder's GitHub repo,
  build command `npm install`, start command `npm start`. You get an https link.
- **Quick test**: `npx localtunnel --port 3000` gives a temporary https link.

## How it works
- `server.js`: a small Node + Socket.IO server that connects people in the same meeting
  and relays chat. No video passes through it.
- `public/`: the web app. Video and audio go directly between participants using WebRTC.

Note: on very strict networks (some offices) direct connections can fail. For that, add a
TURN server to `ICE` at the top of `public/app.js`.
