
// App.js
import React, { useState, useRef } from 'react';
import './index.css';
import Header from './Header';
import SearchBar from './SearchBar/SearchBar.js';
import SearchResults from './SearchResults';
import LoginPage from './LoginPage.js';


const App = () => {
  const [ searchInput, setSearchInput ] = useState('');
  const [ accessToken, setAccessToken ] = useState('');
  const [ artistSong, setArtistSong ] = useState([]);
  const [ uri, setUri ] = useState([]);
  const [ addUriToPlaylist, setAddUriToPlaylist ] = useState([]);
  const [ playListName, setPlayListName ] = useState('');
  

  const [playingUrl, setPlayingUrl] = useState(null);
const audioRef = useRef(new Audio());

const handleTogglePreview = (previewUrl) => {
  if (!previewUrl || !previewUrl.startsWith('http')) {
    alert('No audio preview available for this track.');
    return;
  }

  const audio = audioRef.current;

  // If clicking the currently playing track, pause it
  if (playingUrl === previewUrl) {
    audio.pause();
    setPlayingUrl(null);
  } else {
    audio.src = previewUrl;
    audio.play();
    setPlayingUrl(previewUrl);
    audio.onended = () => setPlayingUrl(null);
  }
};

const handleAuthorization = () => {
  setAccessToken('itunes-guest-mode');
};

  const handleChange = (uri) => {
    setUri((prevUri)=>[...prevUri, uri]);
    setAddUriToPlaylist((prev)=>[...prev, uri.uri])
    console.log('addUriToPlaylist:', addUriToPlaylist)
    console.log('uri:', uri)  
  }
  
  function handleClick(song){
        const indexToRemove = uri.indexOf(song);
        const newUri = uri.filter((u,index)=>index !== indexToRemove)
        setUri(newUri)
        const newAdd = addUriToPlaylist.filter((u,index)=>index !== indexToRemove);
        setAddUriToPlaylist(newAdd)
        console.log(`PlayList: \n `, uri, 
          `\n Index Removed: ${indexToRemove}.`,
           `\n Removed Song:\n`, uri[indexToRemove], 
           '\n SONG URI:\n', song.uri, 
           '\n Added Songs Uri: \n', addUriToPlaylist, 
           '\n Uri List \n', addUriToPlaylist)
  }

  const handleReset = () => {
    setSearchInput('');
    setUri([]);
    setArtistSong([]);
    setPlayListName('');
    audioRef.current.pause();
     setPlayingUrl(null);
  }

  function handlePlayListName(e){
    const { value }= e.target
      setPlayListName(value)
  }
  


const handleExportCsv = () => {
  if (uri.length === 0) {
    alert("Add at least one song to export a CSV.");
    return;
  }

  const headers = ['Track Name', 'Artist', 'Album', 'Preview URL'];
  const rows = uri.map((song) => [
    `"${(song.name || '').replace(/"/g, '""')}"`,
    `"${(song.artists?.[0]?.name || '').replace(/"/g, '""')}"`,
    `"${(song.album?.name || '').replace(/"/g, '""')}"`,
    `"${(song.uri || '').replace(/"/g, '""')}"`
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeFileName = (playListName.trim() || 'jammming_playlist').replace(/[^a-z0-9_-]/gi, '_');

  link.href = downloadUrl;
  link.setAttribute('download', `${safeFileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
};

const handleCreatePlaylist = () => {
  if (!playListName.trim() || uri.length === 0) {
    alert("Please enter a playlist name and add at least one song.");
    return;
  }

  const savedPlaylists = JSON.parse(localStorage.getItem('jammming_playlists') || '[]');
  const newPlaylist = {
    id: Date.now(),
    name: playListName,
    tracks: uri
  };

  localStorage.setItem('jammming_playlists', JSON.stringify([...savedPlaylists, newPlaylist]));
  alert(`Playlist "${playListName}" saved with ${uri.length} tracks!`);

  audioRef.current.pause();
  setPlayingUrl(null);
  setUri([]);
  setAddUriToPlaylist([]);
  setPlayListName('');
};



   
  return (
    <>
    {/* **********HEADER SECTION start************  */}
      <Header />
    {/* **********HEADER SECTION end************  */}
   
    { !accessToken ?  
      <LoginPage
        handleAuthorization={handleAuthorization} 
       />
       :
    // {/* **********SEARCH SECTION start************  */}
    <div className="main_container">
  <div className="main_content">
    <SearchBar
      searchInput={searchInput}
      setSearchInput={setSearchInput}
      setArtistSong={setArtistSong}
      handleReset={handleReset}
    />
  </div>
  

  <div className="container2">
    <div className="results _div">
      <h3>Results</h3>
      {artistSong.map((song) => (
            <SearchResults
                key={song.id}
                onChange={handleChange}
                song={song}
                playingUrl={playingUrl}
                onTogglePreview={handleTogglePreview}
            />
    ))}

    </div>

    <div className="results playlist _div">
      <input
        type="text"
        value={playListName}
        placeholder="PlayList Name"
        onChange={handlePlayListName}
      />
      {uri.map((song) => (
  <div key={song.id} className="results_main_section uri">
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
      onClick={() => handleTogglePreview(song.uri)}
      className="preview_button"
      title="Play 30s Preview"
    >
      {playingUrl === song.uri ? '⏸' : '▶'}
    </button>

    <button
      type="button"
      onClick={() => handleClick(song)}
      className="remove_button results_section_button"
    >
      -
    </button>
  </div>
))}

     <div className="playlist_actions">
  <button
    type="button"
    className="save_button"
    onClick={handleCreatePlaylist}
  >
    SAVE PLAYLIST
  </button>

  <button
    type="button"
    className="export_button"
    onClick={handleExportCsv}
  >
    EXPORT CSV
  </button>
</div>

    </div>
  </div>
</div>


    }
      
    </>
  )
}

export default App;




  