//server to server data request handling
const https = require('https');

const options = {
    hostname: 'fakestoreapi.com',
    path: '/products/',
    method: 'GET',
}
const req = https.request(options, (apiRes) => {
    apiRes.on('data', (data) => {
        console.log(data.toString());
    });
    apiRes.on('error', (e) => {
        console.log(e);
    });
});
req.end(); 