# mingle

A Korean-language prototype for discovering people with similar tastes.

## Run locally

Install dependencies with `npm install`, then start the development server with
`npm run dev`. Create a production build with `npm run build`.

## Prototype notes

- The 10-question quiz builds a taste profile and ranks eight illustrative
  sample profiles by cosine similarity.
- The React interface renders an interactive 3D taste map with Three.js/WebGL.
- Profile details are stored in the browser's local storage only.
- The people shown in the 3D map are sample data; there is no account service,
  backend, or public profile registration yet.