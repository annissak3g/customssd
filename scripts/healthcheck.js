const https = require('https');
const http = require('http');

const url = process.argv[2] || process.env.URL;
if (!url) {
    console.error('Usage: node scripts/healthcheck.js <url>');
    process.exit(2);
}

const lib = url.startsWith('https') ? https : http;
lib.get(url, (res) => {
    console.log(`Status: ${res.statusCode}`);
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Body:', data);
    });
}).on('error', (err) => {
    console.error('Request error:', err.message);
    process.exit(1);
});
