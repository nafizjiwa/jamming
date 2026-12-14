import React from 'react';
import '../src/LoginPage.css';
import logo from './images/favicon.ico';


const LoginPage = ({handleAuthorization}) => {


    return(
        <div className='App'>
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo" />
                <p>
                Ja<span className="Purple-M">MMM</span>ing App Create Playlists.
                </p>
                <button 
                    className="App-button"
                    onClick={handleAuthorization}
                >Welcome to Jammming! Create iTunes Playlist.
                </button>
            </header>
        </div>
    )

       
         
    

}

export default LoginPage;