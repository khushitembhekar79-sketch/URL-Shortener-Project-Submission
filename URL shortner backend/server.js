// server.js

// --- 1. SETUP ---
const express = require('express');
const mongoose = require('mongoose');
const shortid = require('shortid');
const app = express();

// Middleware to parse JSON bodies for POST requests
app.use(express.json());

// Set the port
const PORT = process.env.PORT || 5000;
const DB_URI = 'mongodb://localhost:27017/url_shortener'; // Replace with your MongoDB URI

// --- 2. DATABASE CONNECTION ---
mongoose.connect(DB_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- 3. MONGOOSE SCHEMA & INDEX ---
const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true
  },
  shortCode: {
    type: String,
    required: true,
    // CRITICAL: Ensures the short code is unique and creates a fast, searchable index.
    unique: true, 
    index: true 
  },
  clicks: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Url = mongoose.model('Url', urlSchema);

// --- 4. API ROUTE: URL SHORTENING (POST) ---
// Route: POST /api/shorten
// --- 4. API ROUTE: URL SHORTENING (POST) ---
// Route: POST /api/shorten
app.post('/api/shorten', async (req, res) => {
    // Use 'let' so we can modify originalUrl if the protocol is missing
    let { originalUrl } = req.body; 

    // Basic validation
    if (!originalUrl) {
        return res.status(400).json({ error: 'Original URL is required.' });
    }

    // ⭐ FIX: Protocol Prepending ⭐
    // Check if the URL starts with http:// or https:// using a regular expression.
    const protocolRegex = /^(http|https):\/\//i;
    if (!protocolRegex.test(originalUrl)) {
        // If the protocol is not found, prepend https:// before saving.
        originalUrl = `https://${originalUrl}`;
    }
    // ⭐ END FIX ⭐

    try {
        // 1. Check if the URL has already been shortened (optimization)
        let urlEntry = await Url.findOne({ originalUrl });

        if (urlEntry) {
            // If it exists, return the existing short code
            return res.json({
                originalUrl: urlEntry.originalUrl,
                shortCode: urlEntry.shortCode
            });
        }

        // 2. Generate a unique short code
        const shortCode = shortid.generate();

        // 3. Create a new entry and save it to MongoDB
        urlEntry = new Url({
            originalUrl, // This variable now correctly includes the protocol
            shortCode
        });

        await urlEntry.save();

        // 4. Respond with the shortened URL
        res.status(201).json({
            originalUrl: urlEntry.originalUrl,
            shortCode: urlEntry.shortCode
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error during URL shortening.' });
    }
});

// --- 5. REDIRECTION ROUTE (GET) ---
// Route: GET /:shortCode
// The colon (:) indicates a ROUTE PARAMETER
app.get('/:shortCode', async (req, res) => {
  // Extract the route parameter
  const { shortCode } = req.params; // req.params.shortCode is the key!

  try {
    // 1. Look up the original URL in the database using the indexed shortCode
    const urlEntry = await Url.findOne({ shortCode });

    if (urlEntry) {
      // 2. Optional: Increment click counter
      urlEntry.clicks++;
      await urlEntry.save();

      // 3. Redirect the user to the original URL
      // HTTP 302 Found is typically used for temporary redirects
      return res.redirect(302, urlEntry.originalUrl);
    } 
    
    // 4. If no short code is found, return a 404
    return res.status(404).json({ error: 'URL not found' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during redirection.' });
  }
});

// --- 6. START SERVER ---
app.listen(5000, () => {
  console.log('Server running on port 5000');
});