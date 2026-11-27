# Rt. Hon. Muktar Betara Aliyu, OON — Official Portal

The official portal of **Rt. Hon. Muktar Betara Aliyu, OON**, Member of the Federal House of Representatives for **Biu, Bayo, Kwaya Kusar and Shani Federal Constituency**, Borno State.

Built as a **zaure**, the entrance hall of a Northern Nigerian compound, rendered in carved stone and ink: the five mandates, a walk through the House chamber, the work on film, a photo archive, each LGA's projects, and an audio guide narrated in English and Hausa. The interface is available in **English, Hausa and Babur-Bura**.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages with `.github/workflows/deploy.yml`. The workflow sets `BASE_PATH` (the repo name) and `VITE_SITE_URL` (the public address used for share previews).

## Stack

React 19 + TypeScript, Vite 6, one hand-written stylesheet (`src/styles/site.css`), self-hosted Archivo and Literata fonts, and `lucide-react` icons.
