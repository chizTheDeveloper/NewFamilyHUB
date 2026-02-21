const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/events',
    method: 'GET',
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('BODY: ' + data);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
    if (e.cause) {
        console.error('Cause:', e.cause);
    }
});

req.end();
