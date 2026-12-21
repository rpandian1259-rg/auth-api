const {body,validationResult}=require("express-validator");


// Rules for the email and password submitted during login.
const validator =[
    // Each body(...) rule checks one field from req.body.
    body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),
   
   
    body("password")
    .notEmpty()
    .withMessage("Password is required")
];

// Stop the request when one or more validation rules fail.
const checkValidation = (req,res,next) =>{
    const errors = validationResult(req);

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
