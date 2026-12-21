const express = require("express")
const router = express.Router();

const {userRegister,userLogin}=require("../controllers/authController");

// Using aliases to avoid naming conflicts between register and login validators
//register validation 
const {validator:registerValidator,
    checkValidation:checkRegisterValidation}
    =require("../middleware/validateRegister");

//login validation
const{validator:loginValidator,
    checkValidation:checkLoginValidation}
    = require("../middleware/validateLogin");


router.post("/register",
    registerValidator,
    checkRegisterValidation,
    userRegister)

router.post("/login",
    loginValidator,
    checkLoginValidation,
    userLogin)

module.exports = router;