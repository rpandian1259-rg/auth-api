const {body,validationResult} = require("express-validator");

// Rules for creating a new user account.
const validator = [
    // trim removes extra spaces before the value is checked.
    body("name")
     .trim()
     .notEmpty()
     .withMessage("Name is required"),
    
     body("email")
     .trim()
     // normalizeEmail makes equivalent email formats consistent.
     .normalizeEmail()
     .isEmail()
     .withMessage("Enter a valid email address"),

     body("password")
     .isLength({min:8})
     .withMessage("Password must  be 8  characters")
     
];

// Stop the request when one or more validation rules fail.

const checkValidation = (req,res,next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        // Do not call the controller when the request data is invalid.
        return res.status(400).json({
            success:false,
            message:errors.array()
        });
    }
    next();
}

module.exports = {validator,checkValidation};
