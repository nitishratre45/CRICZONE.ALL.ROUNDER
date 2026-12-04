# CRICZONE Arcade

## Folder structure
- `index.html` — arcade landing page
- `play/index.html` — game markup
- `leaderboard/index.html` — global leaderboard markup
- `assets/css/home.css` — landing page styles
- `assets/css/game.css` — gameplay styles and responsive PC/mobile layouts
- `assets/css/leaderboard.css` — leaderboard styles
- `assets/js/game.js` — player profile, gameplay, timer, target spawning, punch detection, score submission and in-game rankings
- `assets/js/leaderboard.js` — global leaderboard fetch, render and refresh

## Input and layout
The ring uses Pointer Events for mouse, touch and stylus. The layout switches to a two-column desktop experience at wider viewport sizes and a stacked touch-first layout on phones.
