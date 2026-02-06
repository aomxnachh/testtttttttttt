const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const userRoutes = require('./routes/userRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// setting view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// setting layout
app.use(expressLayouts);
app.set('layout', 'layout');
app.set('layout extractScripts', true);
app.set('layout extractStyles', true);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.redirect('/users');
});

app.use('/users', userRoutes);
app.use('/api', apiRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="th">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>404 - Page Not Found</title>
      <style>
        body {
          font-family: 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .error-container {
          text-align: center;
          color: white;
        }
        .error-code {
          font-size: 120px;
          font-weight: bold;
          margin: 0;
        }
        .error-message {
          font-size: 24px;
          margin: 20px 0;
        }
        .back-btn {
          display: inline-block;
          padding: 12px 30px;
          background: white;
          color: #667eea;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          margin-top: 20px;
        }
        .back-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(255,255,255,0.3);
        }
      </style>
    </head>
    <body>
      <div class="error-container">
        <h1 class="error-code">404</h1>
        <p class="error-message">Page Not Found</p>
        <a href="/" class="back-btn">Back to Home</a>
      </div>
    </body>
    </html>
  `);
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send(`
    <!DOCTYPE html>
    <html lang="th">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>500 - Internal Server Error</title>
      <style>
        body {
          font-family: 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #f56565 0%, #e53e3e 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .error-container {
          text-align: center;
          color: white;
        }
        .error-code {
          font-size: 120px;
          font-weight: bold;
          margin: 0;
        }
        .error-message {
          font-size: 24px;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="error-container">
        <h1 class="error-code">500</h1>
        <p class="error-message">❌ Internal Server Error</p>
      </div>
    </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`
Server is running at http://localhost:${PORT}
 MVC Structure:
   - Model: models/userModel.js
   - View: views/users/*.ejs  
   - Controller: controllers/userController.js
   - Routes: routes/userRoutes.js
   - Database: data/users.csv
  `);
});

module.exports = app;
