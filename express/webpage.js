const express = require('express');

const app=express();
const PORT=3022;
const HOSTNAME='localhost';

app.get('/',(req,res)=>{
    res.status(200).send('hello world!\n');
});

app.get('/about',(req,res)=>{
    res.status(200).send('This is the About Page\n');
});

app.get('/contact',(req,res)=>{
    res.status(200).send('<h1>This is the Contact Page</h1>\n');
});

app.get('/products',(req,res)=>{
    const https=require("https");
    const options = {
        hostname: 'fakestoreapi.com',
        path: '/products/',
        method: 'GET',
    };
    const apiReq = https.request(options, (apiRes) => {
        apiRes.on('data', (data) => {
            res.status(200).send(data.toString());
        });
    });
    apiReq.on('error', (e) => {
        console.log(e);
    });
    apiReq.end();
});

app.listen(PORT ,()=>{
    console.log(`Express server running at ${HOSTNAME} on port ${PORT}`);
});