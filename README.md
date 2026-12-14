# Jammming 🎵

A responsive React web application that lets users search the iTunes music catalog, preview 30-second audio clips, build custom playlists, and export their tracklists as CSV files—all without needing an account login.

🔗 **Live Demo:** [itunesplaylist.netlify.app](https://netlify.app)

## Preview
![Jammming App Screenshot](./screenshot.png)
*(Tip: Save your screenshot as `screenshot.png` in the root folder of your repo so it renders right here on GitHub!)*

## Features
- **Instant iTunes Search & Reset:** Search tracks by artist or song title via the public iTunes Search API with one-click **Search** and **Reset** controls—no OAuth or API keys required.
- **Album Artwork & 30-Second Audio Previews:** View track cover art alongside artist and album metadata, and play/pause 30-second audio previews directly in both the search results and playlist panels.
- **Custom Playlist Builder:** Add tracks (`+`), remove tracks (`-`), rename your playlist in real time, and save your playlist state locally.
- **CSV Export:** Download your curated playlist tracklist as a `.csv` file with a single click (**Export CSV**).
- **Responsive Scrollable Layout:** Side-by-side results and playlist containers with independent scrolling and clean text truncation across screen sizes.

## Tech Stack
- **Frontend:** React (Hooks & functional components), JavaScript (ES6+), HTML5, CSS3
- **API:** iTunes Search API (`fetch` / async-await)
- **Deployment & Tooling:** Netlify, Git, GitHub

## Project Structure
```text
src/
├── components/
│   ├── App/            # Main state management (search results, playlist, audio playback, CSV export)
│   ├── SearchBar/      # Controlled search input with Search and Reset buttons
│   ├── SearchResults/  # Displays fetched iTunes tracks with artwork and previews
│   ├── Playlist/       # Editable playlist title, tracklist, Save Playlist, and Export CSV actions
│   ├── TrackList/      # Reusable track list renderer
│   └── Track/          # Individual track item with cover art, preview controls, and +/- actions
└── util/
    └── iTunes.js       # iTunes Search API fetch logic and JSON data formatting
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v16 or higher)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com
   ```
2. Navigate into the project directory:
   ```bash
   cd jamming
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm start
   ```

## Updating `README.md` on GitHub
1. Save your screenshot as **`screenshot.png`** in the root folder of your project (alongside `package.json`).
2. Replace the contents of your **`README.md`** file with the markdown above.
3. Commit and push both files to GitHub:
   ```bash
   git add README.md screenshot.png
   git commit -m "Update README with live demo link, CSV export feature, and app screenshot"
   git push origin main
   ```
