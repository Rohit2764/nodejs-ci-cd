const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Simple route
app.get('/', (req, res) => {
  res.send('Hello, World! This is a sample Node.js app.');
});

// Start server
app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});

module.exports = app; // For testing
