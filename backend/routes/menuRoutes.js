
const express = require("express");
const router = express.Router();

const {
    addMenu,
    getMenus,
    getMenuById,
    updateMenu,
    deleteMenu
} = require("../controller/menuController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post(
    "/addmenu",
    authmiddleware,
    authorizedrole("admin"),
    addMenu
);

router.get(
    "/getmenus",
    authmiddleware,
    getMenus
);

router.get(
    "/:id",
    authmiddleware,
    getMenuById
);

router.patch(
    "/:id",
    authmiddleware,
    authorizedrole("admin"),
    updateMenu
);
router.delete(
    "/:id",
    authmiddleware,
    authorizedrole("admin"),
    deleteMenu
);


module.exports = router;
