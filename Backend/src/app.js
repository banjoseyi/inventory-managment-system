const express = require("express");
require("dotenv").config()

const app = express();
app.use(express.json());

app.listen(3000, () => {
    console.log("app listening on port http://localhost:3000")
})