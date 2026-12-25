# senem-arkaz.ch

Portfolio site built with [Nuxt 4](https://nuxt.com) and pre-rendered to static HTML.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build in .output/public
npx serve .output/public   # preview the static build
```

## Where things live

| Path | What |
| --- | --- |
| `app/data/projects.ts` | All project text, links, and media paths. Add or reorder projects here. |
| `app/pages/` | The three routes: `/`, `/about_me`, `/dig_playthings`. |
| `app/components/` | `Marquee`, `Slideshow`, `ClipVideo`, `ProjectSection`, `CornerLink`. |
| `app/assets/css/main.css` | Global styles and animation tokens. |
| `public/pictures/` | Web-encoded clips (`.mp4`) with a poster frame (`.jpg`) next to each. |

## Adding a video

Encode for the web first (H.264, no audio, faststart) and extract a poster frame:

```bash
ffmpeg -i in.mp4 -an -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart "public/pictures/<folder>/<name>.mp4"
ffmpeg -i in.mp4 -frames:v 1 -q:v 3 "public/pictures/<folder>/<name>.jpg"
```

Then reference `/pictures/<folder>/<name>.mp4` in `app/data/projects.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `.output/public` to GitHub Pages. In the repository settings under
**Pages → Build and deployment**, the source must be set to **GitHub Actions**.
