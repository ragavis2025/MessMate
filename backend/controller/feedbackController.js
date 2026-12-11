const Feedback = require("../models/feedback");

// STUDENT - SUBMIT FEEDBACK
const addFeedback = async (req, res, next) => {
    try {
        const { meal, rating, comments } = req.body;

        if (!meal || !rating || !comments) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const feedback = new Feedback({
            student: req.user.id,
            meal,
            rating,
            comments
        });

        await feedback.save();

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            data: feedback
        });

    } catch (error) {
        next(error);
    }
};


// ADMIN - GET ALL FEEDBACKS
const getFeedbacks = async (req, res, next) => {
    try {
        const feedbacks = await Feedback.find()
            .populate("student", "name email rollno")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Feedbacks fetched successfully",
            data: feedbacks
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addFeedback,
    getFeedbacks
};