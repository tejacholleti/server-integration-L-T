# YouTube Search App

A modern, responsive web application that allows users to search for YouTube videos using the YouTube Data API v3.

## Features

- 🔍 **Real-time Search**: Search YouTube videos by keyword
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ⚡ **Fast & Modern**: Built with vanilla JavaScript and CSS Grid
- 🛡️ **Error Handling**: Comprehensive error handling for API failures
- 🎨 **Beautiful UI**: Clean, YouTube-inspired design with hover effects
- ⌨️ **Keyboard Support**: Press Enter to search from input field

## Setup Instructions

### 1. Get a YouTube API Key
1. Go to the [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select an existing one
3. Enable the **YouTube Data API v3**
4. Create credentials (API Key)
5. Copy the API key

### 2. Configure the App
1. Open `script.js`
2. Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
   ```

### 3. Run the App
- **Option 1**: Open `index.html` directly in your browser
- **Option 2**: Use a local server (recommended for better compatibility):
  ```bash
  # Using Python (if installed)
  python -m http.server 8000

  # Using Node.js (if installed)
  npx http-server

  # Then open http://localhost:8000
  ```

## File Structure

```
youtube-search-app/
├── index.html      # Main HTML structure
├── script.js       # JavaScript logic and API integration
├── style.css       # CSS styling and responsive design
└── README.md       # This file
```

## API Usage

The app uses the YouTube Data API v3 search endpoint with these parameters:
- `part=snippet` - Returns video metadata
- `q={query}` - Search query (URL encoded)
- `type=video` - Restrict to video results only
- `maxResults=12` - Number of results per search
- `key={API_KEY}` - Your API key

## Error Handling

The app handles various error scenarios:
- Invalid or missing API key
- Network connectivity issues
- API quota exceeded
- Invalid search queries
- No search results found

## Security Notes

- Never commit your API key to version control
- Consider using environment variables for production
- Monitor your API usage to avoid unexpected charges
- The app makes client-side API calls (CORS enabled)

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.