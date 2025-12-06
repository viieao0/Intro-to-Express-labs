const express = require('express');
const path = require('path');

const app = express();

// Step
app.use(express.static('public'));

// Step 5
// 
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

///about
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

// test
app.get('/test', (req, res) => {
  res.send('<p>Success!</p>');
});

// Step 4
app.listen(3000, () => {
  console.log(' Server ');
});
