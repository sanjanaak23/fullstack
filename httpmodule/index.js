const http= require('http');
const server=http.createServer((req,res)=>{
    if (req.url ==='/'){
        res.write('<h1>Welcome to the Home Page</h1>');
    } else if (req.url ==='/about'){
        res.write('<h1>About Us</h1>');
    }
    res.end();
})
server.listen(5000);
console.log('server running on localhost 5000');

 