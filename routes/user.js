const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");

router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

router.route("/login")
    .get(userController.renderLoginForm)
    .post(
    saveRedirectUrl,
    passport.authenticate("local", { //check where user already exist or not 
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.login  //it not perform actual login , actual login perform by passport , it is for what after login
);

router.get("/logout", userController.logout);

module.exports = router;