const mongoose = require("mongoose");
const MONGODB_URL = process.env.MONGODB_URL|| "mongodb://localhost:27017/my-database";
const databseconnect = () => {
    mongoose
        .connect(MONGODB_URL)
        .then((conn) => console.log(`Database connected successfully: ${conn.connection.host}`))
        .catch((err) => console.error(`Database connection error: ${err}`));
}
module.exports = databseconnect;