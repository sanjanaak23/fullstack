const http=require('http');

const PORT= 3022;
const HOSTNAME= 'localhost';

const server=http.createServer((req,res) => {
    res.statusCode= 500;
    res.setHeader('Content-Type', 'application/json'); 
    res.end(JSON.stringify({ error: "server error!" }));
});
server.listen ((PORT), () => {
    console.log(`server running at ${HOSTNAME}:${PORT}`);
});