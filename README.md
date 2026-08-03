# Lingo

A small React app with two tools:

1. **Translator** (`/`) — type English text, pick a target language, and translate it via a RapidAPI translation endpoint.
2. **Random String Generator** (`/random-string`) — generate random strings with configurable length and character sets, built with `useState`, `useCallback`, and `useEffect`.

Client-side routing is handled with `react-router-dom`. Styling is Tailwind CSS.

## Setup

```bash
npm install
```

### Configure RapidAPI

1. Create a free account at [rapidapi.com](https://rapidapi.com/).
2. Subscribe to the **Google Translate113** API (free tier available):
   https://rapidapi.com/IRCTCAPI/api/google-translate113
3. Copy your key from the RapidAPI dashboard.
4. Copy `.env.example` to `.env` and paste your key in:

   ```bash
   cp .env.example .env
   ```

   ```
   REACT_APP_RAPIDAPI_KEY=your_key_here
   ```

> Swapping providers: any RapidAPI translation API works. Update `RAPIDAPI_HOST`
> and the request shape in `src/pages/Translator.jsx` to match whichever API
> you subscribe to — most translation APIs on RapidAPI follow a very similar
> `{ from, to, text }` POST body.

### Run locally

```bash
npm start
```

Opens at `http://localhost:3000`.

### Build for production

```bash
npm run build
```

## Project structure

```
src/
  components/
    Navbar.jsx        # top nav with active-route highlighting
  pages/
    Translator.jsx     # RapidAPI-powered translator
    RandomString.jsx   # useState + useCallback + useEffect random string tool
    NotFound.jsx        # 404 fallback route
  App.jsx               # BrowserRouter + Routes setup
  index.js
  index.css
```

## Notes on the Random String Generator

- `useState` holds the length, character-set toggles, generated string, and history.
- `useCallback` memoizes the `generate` function so it has a stable identity across renders.
- `useEffect` calls `generate` on mount and again whenever the memoized function changes
  (i.e., whenever length or character-set options change), so the displayed string is
  always in sync with the current settings without needing a manual "Generate" click.
