# Departures

Alder Central's sample train timetable. A TanStack Start route loads the board through a server function and renders the timetable in the first HTML response.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Railway

In Railway, create a **Website** from this GitHub repo. The Railway option in the TanStack scaffolder configures Nitro and the production start script. Railpack runs the build and launches `node .output/server/index.mjs`. Open the Railway-provided domain and look for the timetable in the first HTML response.

You can run the same production entry point locally with `npm run build` and `npm start`. The timetable in `src/departures.server.ts` is fictional sample data.
