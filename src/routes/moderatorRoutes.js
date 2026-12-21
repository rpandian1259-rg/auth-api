const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const checkRole = require("../middleware/checkRole");

// Only an authenticated moderator can open the dashboard.
// Authentication runs first; role checking runs second.
router.get("/dashboard",authenticate,checkRole("moderator"),
    (req,res)=>{
        res.status(200).json({
            success:true,
            message:"Moderator dashboard access granted"
        });
    }
)
module.exports = router;
