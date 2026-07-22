const express = require("express");
require("dotenv").config();
const connectDB = require("./config/DataBase");
const productRoutes = require("./routes/ProductRoutes")

const app = express();

//Use middleware.....
app.use(express.json());

//connect the database(mongoose)....
connectDB()

app.use("/products", productRoutes);

app.listen(3000, () => {
    console.log("app listening on port http://localhost:3000")
})

