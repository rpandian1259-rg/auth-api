
const express = require("express");
const router = express.Router();


const authenticate = require("../middleware/authenticate");
const checkRole = require("../middleware/checkRole");

// Middleware runs from left to right:
// 1. authenticate checks the JWT, 2. checkRole checks for the admin role.
router.delete("/delete-user",authenticate,
    checkRole("admin"),
    (req,res)=>{
        // This is currently a placeholder response; no database record is deleted yet.
        res.status(200).json({
            success:true,
            message:"Admin access granted"
        });
    }
)

module.exports = router;
