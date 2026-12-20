const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const checkRole = require("../middleware/checkRole");

router.get("/profile",authenticate,checkRole("user"),
    (req,res)=>{
        res.status(200).json({
            success:true,
            message:"User profile access granted"
        })
    }
)
module.exports = router;