const express = require("express");
const adminController = require("../controller/adminController")
const adminAuth = require("../middlewares/adminAuth");
const router = express.Router();

router.get("/login",adminAuth.isLogin, adminController.adminLogin);

router.post("/login", adminController.login);

router.get("/dashboard",adminAuth.checkSession, adminController.dashboard);

router.post("/addUser", adminAuth.checkSession, adminController.addUser);

router.post("/edit/:id", adminAuth.checkSession, adminController.editUser);

router.post("/delete/:id", adminAuth.checkSession, adminController.deleteUser);

router.get("/logout", adminController.logoutAdmin);

module.exports = router;