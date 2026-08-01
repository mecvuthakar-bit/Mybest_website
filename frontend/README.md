# Girlfriend Day Frontend

React + Vite + normal CSS. The frontend reads content from the Express API and saves interactions/messages through `src/api.js`.

## Run

```bash
npm install
npm run dev
```

## Included romantic music

The original instrumental is stored at:

```text
public/music/ours-forever.mp3
```

The play/pause button and synchronized lyric section are implemented in `src/App.jsx`.

The moving `NO` button is rendered only inside the quiz answer playground. It uses `position: absolute`, so it cannot appear elsewhere on the page.
