# 🚀 Deploy Plantify for free, all on Vercel (about 45 minutes)

You will create **two Vercel projects from this same GitHub repo**:

| Project | What it is | Root Directory |
|---------|-----------|----------------|
| `plantify-api` | Backend (FastAPI + AI) | `./` (repo root) |
| `plantify-web` | Frontend (React) | `frontend` |

Everything is free: Vercel Hobby plan (no credit card), Google Gemini free tier.

Do the steps **in this order**. The frontend needs the backend URL, and the backend needs the frontend URL.

**You need:** a GitHub account (this repo) and free accounts on Google and Vercel ("Continue with GitHub").

---

## Step 0 — Check it works on your computer first (10 min)

```bash
# backend (from the project root)
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env               # then put your Gemini key in .env
uvicorn main:app --reload
```
Open http://127.0.0.1:8000/api/health — you should see `"status": "healthy"`.

```bash
# frontend (new terminal)
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 and ask the assistant a question. If this fails, fix it here — don't deploy a broken app.

## Step 1 — Get a Gemini API key (5 min)

1. Go to https://aistudio.google.com/apikey and sign in.
2. Click **Create API key** and copy it.
3. Keep it secret. Never paste it into code or GitHub. It only goes into Vercel's settings.

## Step 2 — Deploy the backend on Vercel (10 min)

1. Go to https://vercel.com → **Add New…** → **Project** → import this repo.
2. Set:
   - **Project Name:** `plantify-api`
   - **Root Directory:** leave as `./`
   - **Framework Preset:** it should say **FastAPI** or **Other** (leave the auto-detected value)
   - **Environment Variables:**
     - `GEMINI_API_KEY` = your key from Step 1
     - `ALLOWED_ORIGINS` = `http://localhost:5173` (we change it in Step 4)
3. Click **Deploy** and wait 1–3 minutes.
4. Copy the URL (e.g. `https://plantify-api.vercel.app`) and open `/api/health` on it. You should see `"status": "healthy"`.

> If you see a Vercel login page instead of JSON: Project → **Settings → Deployment Protection** → set **Vercel Authentication** to **Disabled** for Production, then try again.

## Step 3 — Deploy the frontend on Vercel (10 min)

1. **Add New…** → **Project** → import the **same repo** again.
2. Set:
   - **Project Name:** `plantify-web`
   - **Root Directory:** `frontend`   ← important (click Edit)
   - **Framework Preset:** Vite (auto-detected)
   - **Environment Variables:** `VITE_API_URL` = your backend URL from Step 2, **no slash at the end**
3. Click **Deploy**. Copy the URL (e.g. `https://plantify-web.vercel.app`).

## Step 4 — Connect them (5 min)

The backend only talks to websites it trusts (this is called CORS).

1. Open the `plantify-api` project → **Settings → Environment Variables**.
2. Edit `ALLOWED_ORIGINS` to your **frontend** URL (no slash at the end). Several are allowed, separated by commas:
   `https://plantify-web.vercel.app,http://localhost:5173`
3. Go to **Deployments** → the latest one → **⋯ → Redeploy** (variables only apply to new deployments).
4. Open your frontend URL, go to **AI Assistant** and ask a question. 🎉

There is no sleep mode and no keep-awake step. The first question after a quiet period can take a few extra seconds (a "cold start").

---

## Troubleshooting

| Problem | Likely cause and fix |
|---------|----------------------|
| Red CORS error in the browser console (F12) | `ALLOWED_ORIGINS` doesn't exactly match the frontend URL (check `https`, no trailing `/`), or you didn't redeploy after changing it. |
| Plants page empty or chat never answers | `VITE_API_URL` is wrong or missing. Fix it in `plantify-web` → Settings → Environment Variables, then **Redeploy**. |
| Backend URL shows a login page | Turn off Deployment Protection (see the note in Step 2). |
| Backend build fails | Open the deployment → **Build Logs**, read the last red lines. If it mentions "size" or "250 MB", tell your trainer. |
| Backend returns 500 on every request | Open the deployment → **Runtime Logs**. The most common cause is a missing `GEMINI_API_KEY`. |
| "Too many questions" (429) | Built-in limit: 10 questions per minute per visitor. Change `RATE_LIMIT` in `main.py`. |
| "The AI service is busy" (503) | Gemini free-tier quota is used up. Wait a minute, or try tomorrow. |
| Refreshing `/plants/3` shows 404 | The frontend project's Root Directory must be `frontend` (it contains `vercel.json`). |

## Rules of the road

- ❌ Never commit `.env` or an API key. If one leaks, delete it at aistudio.google.com/apikey and make a new one.
- Every push to `main` redeploys both projects automatically.
- Adding or editing plants in `data/raw/plant_profiles/plants.json` requires rebuilding the search index: delete the two files in `data/processed/`, start the backend locally once (it rebuilds them), then commit the new files.

## Good to know

- This setup is for demos and learning. The backend is serverless, so the 10-per-minute limit is per server instance and not perfectly strict.
- Other free hosts (Render, Hugging Face Spaces) either ask for a credit card or charge for Docker, which is why we use Vercel for both parts.
- For a paying client's site, plan an always-on paid backend (about $7/month).
