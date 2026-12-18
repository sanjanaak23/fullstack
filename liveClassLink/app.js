require('dotenv').config();
const express = require('express');

const cors= require('cors');

const connectToDb= require('./config/db.js');

const app=express();

//express middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors());


//initiate connection to db
connectToDb();

//routes
const userRoutes= require('./routes/userRoutes.js');


app.use('/', userRoutes);


// app.get('/',
// //     (req,res)=>{
// //     res.send('Hello World');    // remove and use it in controller
// // }
// );
module.exports = app;