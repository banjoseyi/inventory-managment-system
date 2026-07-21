const express = require("express");
require("dotenv").config();
const connectDB = require("./config/DataBase");

const app = express();

//connect the database(mongoose)....
connectDB()

//Use middleware.....
app.use(express.json());


app.listen(3000, () => {
    console.log("app listening on port http://localhost:3000")
})