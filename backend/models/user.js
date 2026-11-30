const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number,
    block: String,
    roomno: Number,
    rollno: String,
    year: Number,
    phoneno: String,
    role: String
});

module.exports = mongoose.model("User", userSchema);