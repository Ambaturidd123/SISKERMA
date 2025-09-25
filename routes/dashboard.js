const express = require("express");
const router = express.Router();
const { checkRole } = require("../middleware/role");

router.get("/superadmin", checkRole("superadmin"), (req, res) => {
res.send("Halo Superadmin!");
});

router.get("/admin", checkRole("admin"), (req, res) => {
res.send("Halo Admin!");
});

router.get("/user", checkRole("user"), (req, res) => {
res.send("Halo User!");
});

module.exports = router;
