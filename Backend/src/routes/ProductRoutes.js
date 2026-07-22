const express = require("express");
const router = express.Router();
const Product = require("../model/Products");


// Get all the products in the sysytem
router.get('/', async (req, res) => {
    try {
        //first find all the products and then sort them by whatever value i have in my {code}
        const products = await Product.find().sort({ createdAt: -1, name: 1 });

        res.status(201).json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Could not fetch Product" });
    }
})


//get a product by id
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(400).json({ error: "Could not get the Product" });
        }

        res.status(200).json(product);
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Could not get the Product" })
    }
})

// get all Product that have a quantiyty
router.get("/all/lowStock", async (req, res) => {
    try {

        const products = await Product.find({ quantity: { $lt: 30 } });
        res.status(200).json(products);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Could not fetch product with low qaulity" })
    }
})

//creating a new product to the database
router.post("/", async (req, res) => {
    try {

        const products = await Product.create(req.body);
        res.status(201).json(products);
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Could not add new Product to the system" })
    }
})


//patching a product from the database
router.patch("/:id", async (req, res) => {
    try {
        
        const products = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        //checks if the id that  was enters is a valid id
        if (!products) {
            return res.status(400).json({ error: "Product not found" });
        }
        res.status(200).json({ message: "updated" })
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Could not update the Product" })
    }
})

//Deleting a product
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(400).json({ error: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Could not Delete the product" })
    }
})





module.exports = router;