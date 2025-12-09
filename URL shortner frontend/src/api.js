// Set the base URL for your backend server
// IMPORTANT: Replace this with your actual server address and port (e.g., Vercel URL, Heroku URL)
const API_BASE_URL = 'http://localhost:5000'; 

/**
 * Sends a POST request to the backend to shorten a long URL.
 * * @param {string} longUrl - The full URL to be shortened.
 * @returns {Promise<{shortCode: string}>} - A promise resolving to an object containing the new short code.
 * @throws {Error} - Throws an error if the network request fails or the server returns an error status.
 */
export async function shortenUrl(longUrl) {
    // 1. Validation (optional, but good practice)
    if (!longUrl || typeof longUrl !== 'string' || !longUrl.startsWith('http')) {
        throw new Error('Invalid URL provided.');
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/shorten`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // Sends the long URL to the backend for processing
            body: JSON.stringify({ longUrl }),
        });

        // Check for HTTP error statuses (4xx, 5xx)
        if (!response.ok) {
            // Attempt to read the error message from the server response body
            let errorData;
            try {
                errorData = await response.json();
            } catch (e) {
                // If JSON parsing fails, use the status text
                throw new Error(`Server Error: ${response.status} ${response.statusText}`);
            }
            // Throw the specific error message returned by the server
            throw new Error(errorData.error || `Server returned error status ${response.status}`);
        }

        // Return the parsed JSON data, which should contain the shortCode
        return response.json();

    } catch (error) {
        // Log the error and re-throw it so the component can handle it
        console.error('API Error in shortenUrl:', error);
        throw error;
    }
}

// --- Example of another API function you might add ---
/*
export async function getUrlStats(shortCode) {
    const response = await fetch(`${API_BASE_URL}/api/stats/${shortCode}`);
    if (!response.ok) throw new Error('Failed to fetch stats.');
    return response.json();
}
*/