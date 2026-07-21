const mongoose = require("mongoose");
const { type } = require("node:os");

const productSchema = new mongoose.Schema({
    name: {
        types: String,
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
        trim: true
    },
    quantity: {
        type: Number,
        required: [true, "Quantity is required"],
        min: [0, "Quantity cannot be negative"],
        default: 0,
        trim: true
    },
    suppliers: {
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
    }
}, {
    timestamps: true
});


module.export = mongoose.model("products", productSchema);