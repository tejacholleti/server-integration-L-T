// YouTube API Key - Replace with your actual API key from Google Cloud Console
// WARNING: Do not commit your API key to source control.
const API_KEY = 'YOUR_API_KEY_HERE';

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const resultsDiv = document.getElementById('results');

// Event listeners
searchButton.addEventListener('click', searchVideos);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchVideos();
    }
});

async function searchVideos() {
    const query = searchInput.value.trim();

    // Validate input
    if (!query) {
        showError('Please enter a search term');
        return;
    }

    // Check API key
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please set your YouTube API key in script.js');
        return;
    }

    // Show loading
    showLoading(true);
    hideError();
    clearResults();

    try {
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=12&key=${API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        displayResults(data.items);

    } catch (error) {
        console.error('Search error:', error);
        showError('Failed to search videos: ' + error.message);
    } finally {
        showLoading(false);
    }
}

function displayResults(videos) {
    clearResults();

    if (!videos || videos.length === 0) {
        resultsDiv.innerHTML = '<p>No videos found for your search.</p>';
        return;
    }

    videos.forEach(video => {
        const videoId = video.id.videoId;
        const title = video.snippet.title;
        const thumbnail = video.snippet.thumbnails.medium?.url || video.snippet.thumbnails.default.url;
        const channelTitle = video.snippet.channelTitle;
        const description = video.snippet.description.substring(0, 100) + '...';
        const publishedAt = new Date(video.snippet.publishedAt).toLocaleDateString();

        const videoElement = document.createElement('div');
        videoElement.className = 'video-item';
        videoElement.innerHTML = `
            <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" class="video-link">
                <img src="${thumbnail}" alt="${title}" class="thumbnail">
                <div class="video-info">
                    <h3 class="title">${title}</h3>
                    <p class="channel">By ${channelTitle}</p>
                    <p class="description">${description}</p>
                    <p class="date">Published: ${publishedAt}</p>
                </div>
            </a>
        `;

        resultsDiv.appendChild(videoElement);
    });
}

function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    errorDiv.style.display = 'none';
}

function clearResults() {
    resultsDiv.innerHTML = '';
}