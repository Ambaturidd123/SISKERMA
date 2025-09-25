const express = require("express");
const router = express.Router();
const authController = require("../Controller/authcontroller");

router.get("/login", authController.loginPage);
router.post("/login", authController.login);
router.get("/logout", authController.logout);

module.exports = router;
