const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name required"],
        trim: true
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        trim: true
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"]
    },
    quantity: {
        type: Number,
        required: [true, "Quantity is required"],
        min: [0, "Quantity cannot be negative"],
        default: 0,
    },
    supplier: {
        name: {
            type: String,
            required: [true, "Supplier's Name is required"],
            trim: true
        },
        contact: {
            type: String,
            required: [true, "Contact is required"],
            trim: true
        },
    },
    tags: {
        type: [String],
        index: true
    },
    message: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});


module.exports = mongoose.model("products", productSchema);