/*
 * Temporary static mode: serves content from src/data.json and images from /uploads/
 * so the frontend runs without the backend. Set STATIC_MODE to false to reconnect to API_URL.
 */
const STATIC_MODE = true;
const DATA_URL = '/src/data.json';

/*
 * Where the portfolio API runs. On localhost the pages talk to a local API
 * (`go run .` or `docker compose up` in portfolio-api); everywhere else, to the deployed one.
 */
const API_URL =
  location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? 'http://localhost:8001'
    : 'https://api.68-183-168-8.sslip.io';

// Where /admin keeps the sign-in token for main.js to pick up.
const TOKEN_KEY = 'portfolio-admin-token';
