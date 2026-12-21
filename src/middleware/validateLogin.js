const {body,validationResult}=require("express-validator");


const validator =[
    body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),
   
   
    body("password")
    .notEmpty()
    .withMessage("Password is required")
];

//checkvalidation
const checkValidation = (req,res,next) =>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            success:false,
            message:error.array()
        });
    }
    next();
}

module.exports = {validator,checkValidation};