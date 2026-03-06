const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
}));

mongoose.connect('mongodb://127.0.0.1:27017/studentDB');

app.listen(3000, function() {
    console.log("Server is running on port 3000");
});