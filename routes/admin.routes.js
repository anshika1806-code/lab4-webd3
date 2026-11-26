const express = require("express");
const User = require("../models/user.model");
const { protect, allowRoles } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/users", protect, allowRoles("admin"), async (req, res, next) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
