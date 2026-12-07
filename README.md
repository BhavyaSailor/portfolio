# Bhavya Sailor: portfolio (React + Vite)

## Run it
```bash
npm install
cp .env.example .env     # then add your GEMINI_API_KEY
npm run dev              # http://localhost:5173 (the /api/chat endpoint runs here too)
npm run build
```
Restart `npm run dev` after editing `.env`.

## Content files
- `src/data/profile.js`: contact details, projects, skills. Replace the three PLACEHOLDER values (email, phone, location).
- `src/data/content.js`: nav groups, capabilities, role cards, process steps, pipeline stages.
- `public/Bhavya_Sailor_Resume.pdf`: swap in your final resume (keep the file name).

## Ask Bhavya (AI assistant)
**How it works:** the chat widget (`src/components/AskBhavya.jsx`) posts the question to `/api/chat`. That serverless function (`api/chat.js`) adds your portfolio data and the rules from `server/rules.js`, calls Gemini, and returns only the answer text. The Gemini key never reaches the browser.

**What the bot knows:** `src/data/profile.js` (contact, projects, skills) plus `server/chatFacts.js` (summary, education, languages and so on). Update those files and redeploy to update the bot. Placeholder email/phone/location values are left out of the bot's data automatically until you replace them.

**Environment variables (server-side only, never prefix with VITE_):**
| Name | Purpose |
|---|---|
| `GEMINI_API_KEY` | Required. Create it in Google AI Studio. |
| `ALLOWED_ORIGINS` | Your live URLs, comma separated, e.g. `https://your-site.vercel.app,https://www.yourname.com`. Vercel URLs are allowed automatically, but add every custom domain here. |
| `GEMINI_MODELS` | Optional. Models to try in order, comma separated. Default: `gemini-3.8-flash,gemini-3.5-flash-lite`. If a model returns "high demand" (503), is rate limited or times out, the next one answers. A model that just failed is skipped for 60 seconds. |
| `GEMINI_MODEL` | Optional, older setting. One model to try first; the defaults are used as backups. If you set this to `gemini-3.5-flash-lite` earlier, remove it (or set `GEMINI_MODELS`) so the stronger model is tried first. |
| `GEMINI_TIMEOUT_MS` | Optional. Time limit per model attempt in milliseconds (default 12000). |
| `RATE_LIMIT_PER_MIN` | Optional. Questions per IP per minute (default 12). |

**Deploy on Vercel**
1. Push the repo to GitHub and import it in Vercel (Vite preset).
2. Project Settings, Environment Variables: add `GEMINI_API_KEY` and `ALLOWED_ORIGINS`.
3. Redeploy. Open the site and try the Ask Bhavya button.

**Protect your quota:** the origin check and rate limit only stop casual abuse. In Google AI Studio / Google Cloud, set a spending cap or quota alert on the project that owns the key.

**Test the bot**
```bash
RATE_LIMIT_PER_MIN=60 npm run dev        # terminal 1
npm run test:chat                        # terminal 2
node scripts/test-chat.mjs https://your-site.vercel.app   # against a deployment
```
Read every answer. The script covers greetings, resume questions, missing facts, off-topic questions and prompt-injection attempts.

## The 3D cube
Settings live in `src/cube/config.js`:
- `solveSecondsMin` / `solveSecondsMax`: every solve takes a random time between these (default 4 and 15 seconds).
- `scrambleMoves`, `scrambleMoveMs`, `firstSolveDelayMs`: scramble length, scramble speed, and the pause before the first solve.

How it works: `src/cube/engine.js` holds the cube logic (no DOM), `src/cube/CubeView.js` builds the CSS 3D cube and animates face turns, and `CubeSolver.jsx` runs the scramble, the timer and the Scramble button. The solve replays the scramble backwards, with the total time split unevenly across the moves.

## SEO
- `scripts/seo-plugin.js` runs at build time. From `src/data/profile.js` and `server/chatFacts.js` it writes crawlable HTML into `#root` (React replaces it on load), JSON-LD structured data (Person, WebSite, ProfilePage), `sitemap.xml` and `llms.txt`.
- `profile.siteUrl` sets the canonical URL. Change it if you move to a custom domain, and update the `Sitemap:` line in `public/robots.txt`.
- `public/robots.txt` allows search engines and AI crawlers and blocks `/api/`. `public/og-image.png` is the social preview image.
- In Google Search Console, submit `https://bhavyasailor.vercel.app/sitemap.xml`.

## Other setup
- Contact form: sends messages with EmailJS. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` in `.env` and in Vercel, then redeploy. Template variables: `{{name}}`, `{{email}}`, `{{reason}}`, `{{message}}`, `{{title}}`, `{{time}}`. If they are not set, the form opens the visitor's email app.
- `public/404.html` is served automatically by Vercel for unknown URLs.
