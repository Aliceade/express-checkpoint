const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// 1. Define the Working Hours Middleware
const checkWorkingHours = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = date.getHours(); // 0 - 23

  // Condition: Monday (1) to Friday (5) AND 9am to 5pm (17)
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // It is working hours, proceed to the requested page
  } else {
    // It is outside working hours
    res.send('<h1>Our web application is only available during working hours (Monday to Friday, from 9am to 17pm).</h1>');
  }
};

// 2. Apply Middleware globally (to all routes)
app.use(checkWorkingHours);

// 3. Serve static files (CSS)
// We use 'express.static' so our HTML files can link to style.css
app.use(express.static(path.join(__dirname, 'public')));

// 4. Define Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// 5. Start Server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});