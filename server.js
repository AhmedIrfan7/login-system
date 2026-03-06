const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const User = require('./User');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
}));

mongoose.connect('mongodb://127.0.0.1:27017/studentDB');

function checkAuth(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.send("Access denied");
    }
}

app.post('/register', async function(req, res) {
    const username = req.body.username;
    const password = req.body.password;
    
    const newUser = new User(username, password);
    const message = await newUser.register();
    
    res.send(message);
});

app.post('/login', async function(req, res) {
    const username = req.body.username;
    const password = req.body.password;
    
    const user = new User(username, password);
    const message = await user.login();
    
    if (message === "Login successful") {
        req.session.user = username;
    }
    
    res.send(message);
});

app.get('/dashboard', checkAuth, function(req, res) {
    res.send("Welcome " + req.session.user);
});

app.get('/logout', function(req, res) {
    req.session.destroy(function() {
        res.send("Logout successful");
    });
});

app.listen(3000, function() {
    console.log("Server is running on port 3000");
});