const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// Set EJS
app.set('view engine', 'ejs');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
    res.render('index');
});

// Form submission
app.post('/submit', (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    res.render('result', { name, email });
});

// Server start
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});