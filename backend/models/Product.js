// backend/models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String },
        price: { type: Number, required: true },
        image: { type: String },
        category: { type: String, required: true }, // Men, Women, Kids
        sizes: [{ type: String }], // ["S","M","L","XL"]
        stock: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
