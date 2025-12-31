const http = require('http');

const options = (method, path, data) => ({
    hostname: 'localhost',
    port: 3000,
    path: path,
    method: method,
    headers: {
        'Content-Type': 'application/json',
        ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {})
    }
});

const makeRequest = (method, path, data) => {
    return new Promise((resolve, reject) => {
        const req = http.request(options(method, path, data), (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        statusCode: res.statusCode,
                        body: body.startsWith('[') || body.startsWith('{') ? JSON.parse(body) : body
                    });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, body });
                }
            });
        });
        req.on('error', (e) => reject(e));
        if (data) req.write(data);
        req.end();
    });
};

async function runTests() {
    try {
        console.log('--- Testing GET /cities ---');
        const getCities = await makeRequest('GET', '/cities');
        console.log('Status:', getCities.statusCode);
        console.log('Body:', getCities.body);

        console.log('\n--- Testing POST /cities ---');
        const newCity = JSON.stringify({ name: 'Tokyo', country: 'Japan' });
        const postCity = await makeRequest('POST', '/cities', newCity);
        console.log('Status:', postCity.statusCode);
        console.log('Body:', postCity.body);

        const cityId = postCity.body.id;

        console.log(`\n--- Testing GET /cities/${cityId} ---`);
        const getOne = await makeRequest('GET', `/cities/${cityId}`);
        console.log('Status:', getOne.statusCode);
        console.log('Body:', getOne.body);

        console.log(`\n--- Testing PUT /cities/${cityId} ---`);
        const updateCity = JSON.stringify({ name: 'Tokyo Updated' });
        const putCity = await makeRequest('PUT', `/cities/${cityId}`, updateCity);
        console.log('Status:', putCity.statusCode);
        console.log('Body:', putCity.body);

        console.log(`\n--- Testing DELETE /cities/${cityId} ---`);
        const deleteCity = await makeRequest('DELETE', `/cities/${cityId}`);
        console.log('Status:', deleteCity.statusCode);
        console.log('Body:', deleteCity.body);

        console.log('\n--- Testing GET /cities (Final) ---');
        const finalGet = await makeRequest('GET', '/cities');
        console.log('Status:', finalGet.statusCode);
        console.log('Body:', finalGet.body);

    } catch (error) {
        console.error('Test failed:', error);
    }
}

runTests();
