# Job Switch Explorer

A small JavaScript app for searching, filtering, and comparing job listings.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

1. Clone the repository and open its folder:

   ```sh
   git clone https://github.com/akshayshinde10x/job-switch-explorer.git
   cd job-switch-explorer
   ```

2. Install dependencies and start the development server:

   ```sh
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite (usually `http://localhost:5173`).

You can also run `npm start` to start the development server.

## Production build

```sh
npm run build
npm run preview
```

## Project structure

- `index.html` — app page and controls
- `data/jobs.json` — sample job listings
- `js/` — data loading, filtering, rendering, and app setup
- `images/` — app logo
- `style.css` — app styles
