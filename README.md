# Basic Photography Site

Astro site with [Sveltia CMS](https://sveltiacms.app/) for photo galleries. Hosted on Cloudflare Pages ($0/mo).

## Quick start (local CMS)

```bash
npm install
npm run dev:cms
```

- Site: http://localhost:4321/
- CMS: http://localhost:4321/admin/

Create galleries and upload photos in the CMS, then check http://localhost:4321/galleries/

Full setup (GitHub, OAuth, production): see [docs/CMS_SETUP.md](docs/CMS_SETUP.md).

Before go-live, update `contactEmail` in `src/config/site.ts`.

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Astro dev server only |
| `npm run dev:cms` | Astro + local CMS proxy (for editing) |
| `npm run cms:proxy` | CMS file proxy only (port 8081) |
| `npm run build` | Production build → `dist/` |

## Storage

- Galleries: `src/content/galleries/*.md`
- Images: `public/images/<gallery-slug>/`
- CMS config: `public/admin/config.yml`
