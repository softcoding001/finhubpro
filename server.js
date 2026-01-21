
const express = require('express');
const path = require('path');
const app = express();

// Use the port provided by the hosting environment or default to 3000
const PORT = process.env.PORT || 3000;

/**
 * Serve static files from the root directory.
 * In this environment, .tsx files are automatically transpiled 
 * by the platform when requested via the browser.
 */
app.use(express.static(__dirname));

/**
 * Fallback route for Single Page Application (SPA) support.
 * This ensures that if a user refreshes on a sub-route, 
 * the index.html is served so React can take over routing.
 */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`-----------------------------------------`);
  console.log(`🚀 FinHub Pro is running!`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
  console.log(`📂 Mode: Node.js Static Server`);
  console.log(`-----------------------------------------`);
});
