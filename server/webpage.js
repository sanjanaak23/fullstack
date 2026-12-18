const http=require("http");
const https=require("https");

const PORT=3011;
const HOSTNAME='localhost';

const server=http.createServer((req,res)=>{

    if(req.url==='/'){
        res.statusCode=200;
        res.setHeader('Content-Type','text/plain');
        res.end('Welcome to the Home Page\n');
    }

    else if(req.url==='/about'){
        res.statusCode=200;
        res.setHeader('Content-Type','text/plain');
        res.end('This is the About Page\n');
    }

    else if(req.url==='/contact'){
        res.statusCode=200;
        res.setHeader('Content-Type','text/plain');
        res.end('This is the Contact Page\n');
    }

    else if(req.url==='/products'){ 
        const options = {
            hostname: 'fakestoreapi.com',
            path: '/products/',
            method: 'GET',
        };
        const apiReq = https.request(options, (apiRes) => {
            apiRes.on('data', (data) => { 
                res.statusCode=200;
                res.setHeader('Content-Type','application/json');
                res.end((data.toString()));
            });
        });
            apiReq.on('error', (e) => {
                console.log(e);
            });
            apiReq.end();
    }

    else{
        res.statusCode=404;
        res.setHeader('Content-Type','text/plain');
        res.end('404 Not Found\n');
    }
});

server.listen(PORT,HOSTNAME,()=>{
    console.log(`Server running at http://${HOSTNAME}:${PORT}/`);
});