const path = require('node:path');
const express = require('express');
const { version } = require('./package.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Serve the browser build of axios from node_modules, so no CDN is needed.
const axiosBundle = path.join(__dirname, 'node_modules/axios/dist/axios.min.js');
app.get('/vendor/axios.min.js', (req, res) => res.sendFile(axiosBundle));

app.get('/api/hello', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ message: 'Hello World', version, time: new Date().toISOString() });
});

app.listen(port, (err) => {
  if (err) throw err;
  console.log(`Server listening on http://localhost:${port}`);
});
