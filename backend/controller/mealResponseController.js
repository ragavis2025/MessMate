
const MealResponse = require("../models/mealResponse");
const Menu = require("../models/menu");

// STUDENT - SUBMIT LUNCH RESPONSE
const submitMealResponse = async (req, res, next) => {
    try {
        const { menuId, response } = req.body;

        if (!menuId || !response) {
            return res.status(400).json({
                message: "Menu ID and response are required"
            });
        }

        if (!["Yes", "No"].includes(response)) {
            return res.status(400).json({
                message: "Response must be Yes or No"
            });
        }

        const menu = await Menu.findById(menuId);

        if (!menu) {
            return res.status(404).json({
                message: "Menu not found"
            });
        }

        const mealResponse = await MealResponse.findOneAndUpdate(
            {
                student: req.user.id,
                menu: menuId
            },
            {
                response: response
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Lunch response saved successfully",
            data: mealResponse
        });
    }
    catch (error) {
        next(error);
    }
};


// STUDENT - VIEW OWN RESPONSES
const getMyMealResponses = async (req, res, next) => {
    try {
        const responses = await MealResponse.find({
            student: req.user.id
        }).populate("menu", "day breakfast lunch dinner");

        res.status(200).json({
            data: responses
        });
    }
    catch (error) {
        next(error);
    }
};


// ADMIN - VIEW MEAL REPORTS
const getMealReports = async (req, res, next) => {
    try {
        const menus = await Menu.find();

        const reports = [];

        for (const menu of menus) {
            const yesCount = await MealResponse.countDocuments({
                menu: menu._id,
                response: "Yes"
            });

            const noCount = await MealResponse.countDocuments({
                menu: menu._id,
                response: "No"
            });

            reports.push({
                menuId: menu._id,
                day: menu.day,
                breakfast: menu.breakfast,
                lunch: menu.lunch,
                dinner: menu.dinner,
                yesCount: yesCount,
                noCount: noCount,
                totalResponses: yesCount + noCount
            });
        }

        res.status(200).json({
            data: reports
        });
    }
    catch (error) {
        next(error);
    }
};


module.exports = {
    submitMealResponse,
    getMyMealResponses,
    getMealReports
};
