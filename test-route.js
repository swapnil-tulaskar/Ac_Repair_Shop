import express from "express";

const app = express();
app.use(express.json());

// Simple test route
app.get("/api/repair/my", (req, res) => {
  console.log("✅ Test route hit!");
  res.json({ message: "Success! Route is working" });
});

app.listen(5000, () => {
  console.log("Test server on port 5000");
  console.log("Try: GET http://localhost:5000/api/repair/my");
});