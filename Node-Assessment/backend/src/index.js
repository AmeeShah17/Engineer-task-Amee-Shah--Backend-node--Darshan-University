require("dotenv").config();
require("reflect-metadata");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { createConnection } = require("typeorm");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await createConnection(require("../ormconfig"));
    console.log("✔ Connected to MSSQL using SQL Authentication");

    const app = express();
    app.use(cors());
    app.use(bodyParser.json());

    app.use("/api/auth", authRoutes);
    app.use("/api/users", userRoutes);

    app.listen(PORT, () =>
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  }
}

start();
