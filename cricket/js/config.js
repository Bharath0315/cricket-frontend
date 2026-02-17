/**
 * Configuration Module
 * Manages API endpoints and global settings
 * Version: 1.1.0 - Fixed caching and environment issues
 */

// Detect environment and set API base URL
const API_BASE_URL = (() => {
    // Check if we have a custom API URL from window object
    if (typeof window !== 'undefined' && window.API_BASE_URL) {
        return window.API_BASE_URL;
    }

    // Check for environment or query parameter
    const params = new URLSearchParams(window.location.search);
    if (params.has('apiUrl')) {
        return params.get('apiUrl');
    }

    // Default: use current window location (frontend server proxies to backend)
    const protocol = window.location.protocol;
    const hostname = window.location.hostname;
    const port = window.location.port;

    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
})();

// Configuration constants
const CONFIG = {
    API_BASE_URL: API_BASE_URL,
    API_TIMEOUT: 10000, // 10 seconds
    POLL_INTERVAL: 3000, // 3 seconds
    MAX_RETRIES: 3,
    RETRY_DELAY: 1000, // 1 second
    
    // Features
    ENABLE_WEBSOCKET: false, // Set to true when WebSocket support is added
    ENABLE_REAL_TIME_UPDATES: true,
    
    // Sports
    SPORTS: ['cricket', 'kabaddi', 'volleyball'],
    
    // Match statuses
    MATCH_STATUS: {
        UPCOMING: 'upcoming',
        LIVE: 'live',
        COMPLETED: 'completed'
    }
};

// API Endpoints
const API_ENDPOINTS = {
    MATCHES: {
        LIST: '/api/matches',
        GET: (id) => `/api/matches/${id}`,
        CREATE: '/api/matches',
        UPDATE: (id) => `/api/matches/${id}`,
        SCORE: (id) => `/api/matches/${id}/score`,
        STATUS: (id) => `/api/matches/${id}/status`,
        COMPLETE: (id) => `/api/matches/${id}/complete`
    },
    TEAMS: {
        LIST: '/api/teams',
        GET: (id) => `/api/teams/${id}`,
        REGISTER: '/api/teams/register'
    },
    ACHIEVEMENTS: {
        LIST: '/api/achievements'
    }
};

// Helper function to build full API URL
function getApiUrl(endpoint) {
    return `${API_BASE_URL}${endpoint}`;
}

// Log configuration on load
(function() {
    if (typeof window !== 'undefined' && window.console) {
        console.log('[Config] API Base URL:', API_BASE_URL);
        console.log('[Config] Environment: browser');
        console.log('[Config] Version: 1.1.0');
    }
})();
