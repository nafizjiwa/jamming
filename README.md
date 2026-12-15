# Jammming 🎵

A responsive React web application that lets users search the iTunes music catalog, preview 30-second audio clips, build custom playlists, and export their tracklists as CSV files—all without needing an account login.

🔗 **Live Demo:** [itunesplaylist.netlify.app](https://netlify.app)

## Preview
![Jammming App Screenshot](./screenshot.png)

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
## Future Improvements
- **Loading & Error States:** Add visual loading spinners during iTunes API requests and user-friendly error/empty-state banners when a search returns no matches or fails.
- **Persistent Playlist History:** Store multiple saved playlists in `localStorage` so users can revisit, edit, or re-export past playlists across browser sessions.
- **Audio Progress Bar & Volume Control:** Upgrade the 30-second audio preview button with a playback progress indicator, time remaining display, and volume slider.
- **Track Reordering:** Implement drag-and-drop or up/down controls so users can customize the track order inside their playlist before exporting to CSV.
- **Additional Export Formats:** Support exporting playlists to `.json` or `.m3u` formats alongside `.csv`.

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


