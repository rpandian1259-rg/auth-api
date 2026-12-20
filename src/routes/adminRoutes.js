
const express = require("express");
const router = express.Router();


const authenticate = require("../middleware/authenticate");
const checkRole = require("../middleware/checkRole");

router.delete("/delete-user",authenticate,
    checkRole("admin"),
    (req,res)=>{
        res.status(200).json({
            success:true,
            message:"Admin access granted"
        });
    }
)

module.exports = router;