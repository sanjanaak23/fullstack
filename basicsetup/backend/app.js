const express=require('express');
const app=express(); //server instance

const databseconnect = require('./config/databaseConfig'); //connectdb
const cookieParser = require('cookie-parser'); //cookie parser
const cors = require('cors'); //cors

app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL, // Replace with your frontend URL
    credentials: true
}));

databseconnect(); //database connection

const authRouter = require('./router/authRoute');

app.use('/api/auth/', authRouter);



module.exports=app;