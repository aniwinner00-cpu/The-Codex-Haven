require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");

// Routes
const authorRoute = require("./Routes/authorRoute");
const bookRoute = require("./Routes/bookRoute");


const app = express();

// Connect MongoDB
connectDB();

app.use(express.json()); // Middleware to parse JSON bodies (Crucial for POST requests)

// API Routes
app.use("/api/authors", authorRoute);
app.use("/api/books", bookRoute);     


// Server Port
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});