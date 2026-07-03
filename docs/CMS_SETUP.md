# CMS setup and upload workflow

This site uses **[Sveltia CMS](https://sveltiacms.app/)** (git-backed) for dad to create trips and upload photos. Astro renders the public site from files in `src/content/` and images in `public/images/`.

## Storage layout

| Path | Purpose |
|------|---------|
| `src/content/trips/*.md` | One file per trip (title, date, description, cover, ordered photo list) |
| `src/content/pages/about.md` | About page content |
| `public/images/` | Uploaded photos (WebP, max 2048px — configured in CMS) |
| `public/admin/` | CMS UI (`/admin/`) and `config.yml` |

## Local development (test uploads now)

1. **Initialize git** (required for the local CMS proxy):

   ```bash
   git init
   git add .
   git commit -m "Initial scaffold"
   ```

2. **Start Astro + CMS proxy** (two processes, one command):

   ```bash
   npm run dev:cms
   ```

3. Open **http://localhost:4321/admin/**

4. When prompted, use **Sign in with token** (quickest for local testing):
   - Or skip auth if working purely locally — the proxy writes files directly when `local_backend: true`.

5. **Create a trip:** Trips → New Trip → fill title, date → Save

6. **Add photos:** Open the trip → Gallery → Add item → upload JPEG → Save

7. **Reorder:** Drag gallery items, then Save

8. **Verify:** Visit http://localhost:4321/trips/

### What `npm run cms:proxy` does

Runs `decap-server` on port **8081**. With `local_backend: true` in `config.yml`, the CMS saves to your local filesystem instead of GitHub — no OAuth needed for development.

## Production: GitHub + Cloudflare Pages

### 1. Create GitHub repo

```bash
# Update public/admin/config.yml — set backend.repo to your repo
git remote add origin git@github.com:YOUR_USER/gallery_site.git
git push -u origin main
```

### 2. Deploy site to Cloudflare Pages

- Connect the GitHub repo in Cloudflare dashboard
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22+

### 3. GitHub OAuth for dad (production login)

Dad needs one-click GitHub login (not a personal access token). Deploy **[sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth)**:

1. Click **Deploy to Cloudflare Workers** on that repo (free tier)
2. Register a [GitHub OAuth App](https://github.com/settings/applications/new):
   - Callback URL: `https://YOUR-WORKER.workers.dev/callback`
3. Set Worker env vars: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
4. Uncomment and set `backend.base_url` in `public/admin/config.yml` to your Worker URL
5. Commit and push — dad logs in at `yoursite.com/admin/`

**For dad:** Create a dedicated GitHub account, save login in browser, bookmark `/admin/`.

### 4. Disable local backend in production

Before going live, remove or set `local_backend: false` in `config.yml` so saves go to GitHub (triggers Cloudflare rebuild ~1–2 min).

## Dad's upload cheat sheet

1. Export JPEG from Lightroom — **2048px long edge**, quality 80–85%
2. Go to **yoursite.com/admin** → log in
3. **Trips → New Trip** (or open an existing trip)
4. **Gallery → Add item** → upload photo → optional caption
5. **Drag photos** to set order → **Save**
6. Wait ~2 minutes → view trip on the site

**Bulk tip:** Upload many files at once in **Asset Library**, then add gallery items by picking from the library.

## Image handling

Configured in `public/admin/config.yml` under `media_libraries`:

- Max file size: 10 MB
- Auto-convert to WebP, quality 85
- Max dimensions: 2048 × 2048
- Stored under `public/images/` in the repo

For large libraries later, migrate images to Cloudflare R2 (optional future step).
