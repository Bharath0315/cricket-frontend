/**
 * Configuration Module
 * Manages API endpoints and global settings
 * Version: 1.2.0 - Fixed backend connection
 */

// Force use of Python backend on port 8000
const API_BASE_URL = 'http://127.0.0.1:8000';

// Configuration constants
const CONFIG = {
    API_BASE_URL: API_BASE_URL,
    API_TIMEOUT: 10000, // 10 seconds
    POLL_INTERVAL: 3000, // 3 seconds
    MAX_RETRIES: 3,
    RETRY_DELAY: 1000, // 1 second
    
    // Features
    ENABLE_WEBSOCKET: false,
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
        REGISTER: '/api/teams/register',
        VERIFY: '/api/teams/verify'
    },
    PLAYERS: {
        LIST: '/api/players'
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
        console.log('[Config] Backend: Python Flask on port 8000');
        console.log('[Config] Version: 1.2.0');
    }
})();
