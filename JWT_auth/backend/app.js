const express = require('express');
const app=express();
app.use('/', (req,res)=>{
    res.status(200).json({message: "JWT Authentication Server Running updated again!"});
});

module.exports = app;
