const express = require("express");
const cors = require("cors");
const indexRoutes = require("./routes/index");

const app = express();
const PORT = 3000;

//Middleware
app.use(cors());
app.use(express.json());

// Link routes
app.use("/", indexRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});