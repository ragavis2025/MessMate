const express = require("express");
const router = express.Router();

const {
    addFeedback,
    getFeedbacks
} = require("../controller/feedbackController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/add", authmiddleware, authorizedrole("student"), addFeedback);

router.get("/getfeedbacks", authmiddleware, authorizedrole("admin"), getFeedbacks);

module.exports = router;