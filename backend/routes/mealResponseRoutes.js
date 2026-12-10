
const express = require("express");
const router = express.Router();

const {
    submitMealResponse,
    getMyMealResponses,
    getMealReports
} = require("../controller/mealResponseController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/submit", authmiddleware, authorizedrole("student"), submitMealResponse);

router.get("/my-responses", authmiddleware, authorizedrole("student"), getMyMealResponses);

router.get("/reports", authmiddleware, authorizedrole("admin"), getMealReports);

module.exports = router;
