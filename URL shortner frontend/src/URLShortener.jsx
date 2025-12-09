// src/URLShortener.jsx

import React, { useState } from 'react';
// Assuming your API service file is in src/api.js
// import { shortenUrl } from './api'; 

// 🛑 FIX: Explicitly set the domain to the backend server's address (port 5000)
// This ensures the short link hits the Express redirection route.
const REDIRECT_DOMAIN = 'http://localhost:5000'; 

const URLShortener = () => {
    // State for user input, result, and status messages
    const [longUrl, setLongUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        setError(null);
        setShortUrl('');
        setIsLoading(true);

        try {
            // NOTE: REPLACE THIS ENTIRE SECTION WITH YOUR ACTUAL FETCH CALL
            // --- ACTUAL API CALL IMPLEMENTATION (EXAMPLE) ---
            const API_ENDPOINT = '/api/shorten'; 
            
            const response = await fetch(API_ENDPOINT, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ originalUrl: longUrl }) // Use 'originalUrl' to match server.js
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Server error.');
            }

            const data = await response.json();
            const shortCode = data.shortCode; 
            // --- END ACTUAL API CALL IMPLEMENTATION ---

            // ⭐ FIX IMPLEMENTED HERE: Use REDIRECT_DOMAIN (http://localhost:5000)
            const fullShortUrl = `${REDIRECT_DOMAIN}/${shortCode}`; 
            
            setShortUrl(fullShortUrl);
            setLongUrl(''); 

        } catch (err) {
            setError(`Failed to shorten URL: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <h1>🔗 URL Shortener</h1>
            
            <form onSubmit={handleSubmit}>
                <input 
                    type="url" 
                    id="long-url"
                    name="longUrl"
                    placeholder="Enter your long URL here (e.g., https://example.com)" 
                    value={longUrl}
                    onChange={(e) => setLongUrl(e.target.value)}
                    required
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Shortening...' : 'Shorten Link'}
                </button>
            </form>

            {error && (
                <p id="error-message" className="visible">
                    {error}
                </p>
            )}

            {shortUrl && (
                <div id="result-container" className="visible">
                    <p>Your Shortened URL:</p>
                    <a id="short-url-link" href={shortUrl} target="_blank" rel="noopener noreferrer">
                        {shortUrl}
                    </a>
                </div>
            )}
        </div>
    );
};

export default URLShortener;