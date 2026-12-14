import React from 'react';
import './SearchBar.css';

function SearchBar({ searchInput, setSearchInput, setArtistSong, handleReset }) {
  const handleSearch = async () => {
    if (!searchInput || !searchInput.trim()) return;

    try {
      const host = ['itunes', 'apple', 'com'].join('.');
      const url = new URL(`https://${host}/search`);
        url.searchParams.set('term', searchInput);
        url.searchParams.set('entity', 'song');
        url.searchParams.set('limit', '20');

        const response = await fetch(url.toString());


      if (!response.ok) {
        throw new Error(`iTunes API Error: ${response.status}`);
      }

      const data = await response.json();

      const formattedTracks = data.results.map((track) => ({
        id: track.trackId,
        name: track.trackName,
        uri: track.previewUrl || `itunes:track:${track.trackId}`,
        album: {
          name: track.collectionName,
          images: [
            { url: track.artworkUrl100?.replace('100x100', '300x300') || '' }
          ]
        },
        artists: [{ name: track.artistName }]
      }));

      setArtistSong(formattedTracks);
    } catch (error) {
      console.error('Error fetching songs from iTunes:', error);
    }
  };

  return (
    <>
      <label className="label" htmlFor="search-input">
        Search Artist or Song:
      </label>
      <input
        className="input_box"
        id="search-input"
        value={searchInput}
        placeholder="Enter artist or song..."
        onKeyUp={(event) => {
          if (event.key === 'Enter') {
            handleSearch();
          }
        }}
        onChange={(e) => setSearchInput(e.target.value)}
      />
      <button
        type="button"
        className="search_button"
        onClick={handleSearch}
      >
        SEARCH
      </button>
      <button
        type="button"
        className="reset_button"
        onClick={handleReset}
      >
        RESET
      </button>
    </>
  );
}

export default SearchBar;
