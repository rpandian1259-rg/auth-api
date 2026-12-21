const express = require("express")
const router = express.Router();

const {userRegister,userLogin}=require("../controllers/authController");

// Use aliases because both validation files export the same property names.
const {validator:registerValidator,
    checkValidation:checkRegisterValidation}
    =require("../middleware/validateRegister");

const{validator:loginValidator,
    checkValidation:checkLoginValidation}
    = require("../middleware/validateLogin");


// Register flow: validate the body, then run the controller.
router.post("/register",
    registerValidator,
    checkRegisterValidation,
    userRegister)

// Login flow: validate the body, then run the controller.
router.post("/login",
    loginValidator,
    checkLoginValidation,
    userLogin)

module.exports = router;
