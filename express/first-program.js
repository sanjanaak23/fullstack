const express = require('express');

const app=express();
const PORT=3011;
const HOSTNAME='localhost';

app.get('/',(req,res)=>{
    res.status(200).send('hello world!\n');
});

app.listen(PORT ,()=>{
    console.log(`Express server running at ${HOSTNAME} on port ${PORT}`);
});