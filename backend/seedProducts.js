// backend/seedProducts.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
    {
        name: "Classic White T-Shirt",
        description: "100% cotton, regular fit",
        price: 499,
        image: "https://images.pexels.com/photos/1002638/pexels-photo-1002638.jpeg",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
        stock: 50,
    },
    {
        name: "Blue Denim Jeans",
        description: "Slim fit denim jeans",
        price: 1299,
        image: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 30,
    },
    // ...add at least 20 diverse products (Men/Women/Kids, T-shirt, Hoodie, Jacket, Dress, etc.)
];

const seed = async () => {
    try {
        await connectDB();
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log("Products seeded");
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seed();
