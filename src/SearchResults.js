import React from 'react';

export default function SearchResults(props) {
  const { song, onChange, playingUrl, onTogglePreview } = props;

  const handleClick = (song) => {
    onChange(song);
  };

  return (
    <div key={song.id} className="results_main_section">
      {song.album?.images?.[0]?.url && (
        <img
          src={song.album.images[0].url}
          alt={song.album.name || song.name}
          className="album_thumb"
        />
      )}

      <div className="results_section">
        <div className="bold">{song.name}</div>
        <div className="song_name">
          <span>{song.artists[0].name}</span>
          <span className="vertical_line">{}</span>
          <span>{song.album?.name}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onTogglePreview(song.uri)}
        className="preview_button"
        title="Play 30s Preview"
      >
        {playingUrl === song.uri ? '⏸' : '▶'}
      </button>

      <button
        type="button"
        onClick={() => handleClick(song)}
        className="results_section_button"
      >
        +
      </button>
    </div>
  );
}
