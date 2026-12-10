
const mongoose = require("mongoose");

const mealResponseSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    menu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu",
        required: true
    },
    response: {
        type: String,
        enum: ["Yes", "No"],
        required: true
    }
}, { timestamps: true });

mealResponseSchema.index({ student: 1, menu: 1 }, { unique: true });

module.exports = mongoose.model("MealResponse", mealResponseSchema);
