import express from "express";
import pg from "pg";

const { Client } = pg;

const app = express();
const PORT = 5000;

// PostgreSQL
const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

await client
  .connect()
  .then(() => console.log("✅ Connected to PostgreSQL"))
  .catch((err) => {
    console.error("❌ PostgreSQL connection error:", err.message);
    process.exit(1);
  });

// Healthcheck
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Test API
app.get("/api/data", async (req, res) => {
  const result = await client.query("SELECT NOW()");
  res.json({ now: result.rows[0].now });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
