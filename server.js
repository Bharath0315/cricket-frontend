const express = require('express');
const path = require('path');
const cors = require('cors');
const compression = require('compression');
const http = require('http');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;
const usePythonBackend = process.env.USE_PYTHON_BACKEND !== 'false';
const pythonBackendPort = process.env.PYTHON_BACKEND_PORT || 8000;

console.log('🔧 Configuration:');
console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
console.log(`   Port: ${port}`);
console.log(`   Use Python Backend: ${usePythonBackend ? 'Yes' : 'No'}`);
console.log('');

// ============ Middleware ============
app.use(compression({
  level: 6,
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  }
}));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============ Proxy to Python Backend ============
function proxyToPython(req, res) {
  // Parse the URL to get path and query separately
  const urlObj = new URL(req.url, `http://localhost:${req.socket.localPort || 3000}`);
  const pathPart = urlObj.pathname;
  const queryPart = urlObj.search;
  
  // Build the proxy path - add /api prefix and keep query string
  const proxyPath = '/api' + pathPart + queryPart;
  const options = {
    hostname: 'localhost',
    port: pythonBackendPort,
    path: proxyPath,
    method: req.method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  console.log(`[PROXY] ${req.method} ${req.url} -> localhost:${pythonBackendPort}${proxyPath}`);

  const proxyReq = http.request(options, (proxyRes) => {
    res.status(proxyRes.statusCode);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (error) => {
    console.error('[PROXY ERROR]', error.message);
    res.status(500).json({ 
      error: 'Python backend unavailable',
      message: `Make sure Python backend is running on port ${pythonBackendPort}`
    });
  });

  if (req.body && Object.keys(req.body).length > 0) {
    proxyReq.write(JSON.stringify(req.body));
  }
  
  proxyReq.end();
}

// ============ API Routes ============

// Proxy all /api requests to Python backend
app.use('/api', (req, res) => {
  console.log(`[API] ${req.method} ${req.path}`);
  
  if (usePythonBackend) {
    return proxyToPython(req, res);
  }
  
  res.status(503).json({ 
    error: 'Backend not configured',
    message: 'Python backend is disabled. Set USE_PYTHON_BACKEND=true'
  });
});

// ============ Static Files ============
const staticOptions = {
  maxAge: 0,  // Disable caching for development
  etag: false,
  lastModified: false,
  setHeaders: (res, path) => {
    // Disable all caching for development
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
};

app.use('/cricket', express.static(path.join(__dirname, 'cricket'), staticOptions));
app.use(express.static(path.join(__dirname), staticOptions));

// ============ SPA Fallback ============
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'), (err) => {
    if (err) {
      console.error('Error serving file:', err);
      res.status(500).json({ error: 'Failed to serve page' });
    }
  });
});

// ============ Error Handling ============
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Unknown error'
  });
});

// ============ Server Startup ============
const server = app.listen(port, () => {
  console.log('');
  console.log(`🚀 Frontend Server running at http://localhost:${port}`);
  console.log(`📁 Serving from: ${__dirname}`);
  console.log(`🌐 Website: http://localhost:${port}`);
  console.log(`📡 API Base: http://localhost:${port}/api`);
  console.log('');
  
  if (usePythonBackend) {
    console.log('📊 Using Python Backend (Flask)');
    console.log(`   Backend URL: http://localhost:${pythonBackendPort}`);
    console.log('');
    console.log(`⚠️  Make sure Python backend is running:`);
    console.log(`   cd backend && python app.py`);
  } else {
    console.log('❌ Python backend is disabled');
  }
  
  console.log('');
  console.log('💡 Tip: Set environment variables in .env file');
  console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
