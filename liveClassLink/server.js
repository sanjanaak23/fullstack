const app= require('./app.js');

const PORT= process.env.PORT || 5000;
const HOSTNAME= process.env.HOST || 'localhost';
const connectToDb = require('./config/db');

connectToDb(); 


app.listen(PORT ,()=>{
    console.log(`Express server running at http://${HOSTNAME}:${PORT}`);
});