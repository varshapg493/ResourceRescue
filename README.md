# ResourceRescue — Simple Node.js version

This is a lightweight, colorful starter website. It uses **Node.js only** on the server.
It does not use MongoDB, Express, a database, or environment-specific credentials.

## Run locally

1. Install Node.js.
2. Open a terminal in this folder.
3. Run `npm.cmd start` in Windows PowerShell (or `npm start` in a shell that allows it).
4. Open `http://localhost:5000`.

## Deploy

Deploy this folder as a Node web service. The start command is `npm start`.
The server listens on the `PORT` environment variable supplied by the hosting provider.

## Important demo limitations

- Sign-in is a **front-end demo only**. It accepts any non-empty email and password and stores the display name in browser localStorage.
- Requests are stored only in the current browser using localStorage.
- There is no real authentication, shared database, or cross-device persistence.
- Do not use this demo for real user accounts or sensitive information.
