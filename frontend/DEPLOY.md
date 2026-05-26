Netlify deployment guide

Quick options to get a public URL:

1) Drag-and-drop (fastest)
- Run `npm install` and `npm run build` in the `frontend` folder.
- Zip or drag the entire `build` folder into Netlify Sites → "Add new site" → "Deploy manually".
- Netlify will return a public URL you can share.

2) GitHub → Netlify (recommended for CI)
- Create a GitHub repo and push your project.
- In Netlify, choose "New site from Git" → connect GitHub → pick your repo.
- Set build command: `npm run build`
- Set publish directory: `build`
- Deploy and Netlify gives you a public URL.

Optional: Local ZIP for manual upload
- I created `build.zip` (if present) so you can drag-and-drop without zipping.

If your app needs the backend API, deploy the `backend/` separately (Railway, Render, or Heroku) and update frontend API URLs to the deployed backend.
