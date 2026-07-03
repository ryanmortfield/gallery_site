# CMS setup and upload workflow

This site uses **[Sveltia CMS](https://sveltiacms.app/)** (git-backed) for dad to create galleries and upload photos. Astro renders the public site from files in `src/content/` and images in `public/images/`.

## Storage layout

| Path | Purpose |
|------|---------|
| `src/content/galleries/*.md` | One file per gallery (title, date, description, photo list) |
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

2. **Start Astro + CMS proxy**:

   ```bash
   npm run dev:cms
   ```

3. Open **http://localhost:4321/admin/**

4. **Create a gallery:** Galleries → New Gallery → name + date → Save once

5. **Add photos (bulk):** Open the gallery → **Photos** → select many files or drag a batch → Save

6. **Verify:** Visit http://localhost:4321/galleries/

### Gallery form

| Field | What dad does |
|-------|----------------|
| **Gallery name** | Scotland 2024, Wildlife, etc. |
| **Date** | When the photos were taken |
| **Photos** | Select or drag **many JPEGs at once** |
| **About this gallery** | Optional intro above the whole set |

Photos upload to `public/images/<gallery-slug>/` automatically.

## Production: GitHub + Cloudflare Pages

See previous sections in this file for GitHub repo, Cloudflare Pages deploy, and sveltia-cms-auth OAuth setup.

Before going live, set `local_backend: false` in `config.yml`.

## Dad's upload cheat sheet

1. Export JPEG from Lightroom — **2048px long edge**, quality 80–85%
2. Go to **yoursite.com/admin** → log in
3. **Galleries → New Gallery** — name and date → Save
4. **Photos** → select many files or drag them in → **Save**
5. Wait ~2 minutes → view at `/galleries/your-gallery-name/`

**Bulk tip:** Ctrl/Cmd+click or Shift+click to select many photos in the file picker.

## Image handling

- Max file size: 10 MB
- Auto-convert to WebP, quality 85, max 2048×2048
- Stored under `public/images/<gallery-slug>/`
