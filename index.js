const express = require("express");
const app = express();

app.use(express.json());

// POST endpoint for validation
app.post("/validate", (req, res) => {
  res.json({
    "0": "12345",
    "1": "SUCCESS",
    "transaction": {
      "id": "12345"
    }
  });
});

// Use the port provided by hosting platforms, otherwise fallback to 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

