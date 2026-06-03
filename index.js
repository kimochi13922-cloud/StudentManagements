const express = require('express');

const app = express();
const port = 3000;

// Import our new router
const routing = require('./Routing');

// Serve static files (like CSS) from 'public'
app.use(express.static('public'));

// Use the routes from Routing.js
app.use('/', routing);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});