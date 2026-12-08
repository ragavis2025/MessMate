const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must contain atleast 3 characters"]
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain atleast 8 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age should be minimum 18"]
    },
    block: {
        type: String,
        required: true
    },
    roomno: {
        type: Number,
        required: true
    },
    rollno: {
        type: String,
        required: true,
        unique: true
    },
    year: {
        type: Number,
        required: true
    },
    phoneno: {
        type: String,
        required: true,
        minlength: [10, "Phone number must contain 10 digits"],
        maxlength: [10, "Phone number must contain 10 digits"]
    },
    role:{
        type : String,
        default : "student"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
});

module.exports = mongoose.model("User", userSchema);
