const express = require("express");
const routes = express.Router();

// Test route
routes.get("/", (req, res) => {
    res.send("Hello from my route");
});

module.exports = routes;