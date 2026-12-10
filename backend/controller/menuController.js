
const Menu = require("../models/menu");

const addMenu = async (req, res, next) => {
    try {
        const { day, breakfast, lunch, dinner } = req.body;

        if (!day || !breakfast || !lunch || !dinner) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingMenu = await Menu.findOne({ day });

        if (existingMenu) {
            return res.status(409).json({
                success: false,
                message: "Menu already exists for this day"
            });
        }

        const menu = new Menu({
            day,
            breakfast,
            lunch,
            dinner
        });

        await menu.save();

        res.status(201).json({
            success: true,
            message: "Menu added successfully",
            data: menu
        });

    } catch (error) {
        next(error);
    }
};


const getMenus = async (req, res, next) => {
    try {
        const menus = await Menu.find().sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            message: "Menus fetched successfully",
            data: menus
        });

    } catch (error) {
        next(error);
    }
};

const getMenuById = async (req, res, next) => {
    try {
        const menu = await Menu.findById(req.params.id);

        if (!menu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Menu fetched successfully",
            data: menu
        });

    } catch (error) {
        next(error);
    }
};

const updateMenu = async (req, res, next) => {
    try {
        const { day, breakfast, lunch, dinner } = req.body;

        const updatedMenu = await Menu.findByIdAndUpdate(
            req.params.id,
            {
                day,
                breakfast,
                lunch,
                dinner
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedMenu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Menu updated successfully",
            data: updatedMenu
        });

    } catch (error) {
        next(error);
    }
};

const deleteMenu = async (req, res, next) => {
    try {
        const deletedMenu = await Menu.findByIdAndDelete(
            req.params.id
        );

        if (!deletedMenu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Menu deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addMenu,
    getMenus,
    getMenuById,
    updateMenu,
    deleteMenu
};
