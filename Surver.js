



// const express = require("express");
// const app = express();
// require("dotenv").config();
// const PORT = process.env.PORT ||8000;


// app.use(express.json());

// const todoRoutes = require("./routes/todo");

// app.use("/api/v1",todoRoutes);

// app.listen(PORT, () => {
//     console.log(`server started successfully at ${PORT}`);
// })


// // connect db

// const dbconnect = require("./config/database");
// dbconnect();

// app.get("/" , (req , res) => {
//     res.send (`<h1> hello bro kya haal </h1>`);

// })


const express = require("express");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// Routes
const todoRoutes = require("./routes/todo");
app.use("/api/v1", todoRoutes);

// Test route
app.get("/", (req, res) => {
    res.send(`<h1>Hello bro, kya haal</h1>`);
});

// Connect DB and start server
const dbconnect = require("./config/database");
dbconnect()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Server started successfully at port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ Failed to connect to DB:", err.message);
    });
