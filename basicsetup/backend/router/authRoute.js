const express= require('express');
const jwtAuth = require('../middleware/jwtAuth');
const authRouter= express.Router(); 

const {signup} = require('../controller/authController');
const {signin} = require('../controller/authController');
const {getUser} = require('../controller/authController');
const {logout} = require('../controller/authController');


authRouter.post('/signup', signup);
authRouter.post('/signin', signin);
authRouter.get('/user', jwtAuth, getUser);
authRouter.get('/logout', jwtAuth, logout);

module.exports=authRouter;