const express = require('express');
const router = express.Router();
const usersController = require("../controller/usersController");
const auth = require("../middlewares/auth")

router.get("/login",auth.isLogin, usersController.loadLogin);

router.get("/register",auth.isLogin, usersController.loadRegister)

router.post("/register", usersController.registerUser);

router.post("/login", usersController.loginUser);

router.get("/home",auth.checkSession, usersController.loadHome);

router.get("/logout", auth.checkSession, usersController.logout);

module.exports = router;