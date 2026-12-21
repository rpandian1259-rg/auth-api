const {body,validationResult} = require("express-validator");

const validator = [
    body("name")
     .trim()
     .notEmpty()
     .withMessage("Name is required"),
    
     body("email")
     .trim()
     .normalizeEmail()
     .isEmail()
     .withMessage("Enter a valid email address"),

     body("password")
     .isLength({min:8})
     .withMessage("Password must  be 8  characters")
     
];

//incase validator become this validationresult is work

const checkValidation = (req,res,next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success:false,
            message:error.array()
        });
    }
    next();
}

module.exports = {validator,checkValidation};