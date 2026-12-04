
import http from 'node:http';
import { getWindowsEvents } from './windowsLogs.js';

const PORT = 4000;

const server = http.createServer(async (req, res) => {
  // CORS
  res.setHeader(
    'Access-Control-Allow-Origin',
    'http://localhost:5173'
  );

  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, OPTIONS'
  );

  res.setHeader(
    'Content-Type',
    'application/json; charset=utf-8'
  );

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Read URL path without query parameters
  const pathname = new URL(
    req.url,
    `http://localhost:${PORT}`
  ).pathname;

  // Windows events API
  if (req.method === 'GET' && pathname === '/api/events') {
    try {
      const events = await getWindowsEvents();

      res.writeHead(200);

      res.end(JSON.stringify({
        success: true,
        source: 'Windows System Event Log',
        mode: 'real',
        count: events.length,
        events
      }));

    } catch (error) {
      console.error('Windows Events Error:', error);

      res.writeHead(500);

      res.end(JSON.stringify({
        success: false,
        error: 'Could not read Windows events',
        details: error.message
      }));
    }

    return;
  }

  // API health check
  if (req.method === 'GET' && pathname === '/') {
    res.writeHead(200);

    res.end(JSON.stringify({
      success: true,
      message: 'CYBER SHIELD API is running',
      endpoint: '/api/events'
    }));

    return;
  }

  // Not found
  res.writeHead(404);

  res.end(JSON.stringify({
    success: false,
    error: 'Not found'
  }));
});

// Start server
server.listen(PORT, '127.0.0.1', () => {
  console.log('================================');
  console.log('CYBER SHIELD API');
  console.log(`Running at http://localhost:${PORT}`);
  console.log(`Events: http://localhost:${PORT}/api/events`);
  console.log('================================');
});
