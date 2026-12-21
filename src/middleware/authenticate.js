const jwt = require("jsonwebtoken");

// Check that the request contains a valid Bearer token.
const authenticate =  (req, res, next) => {

    try {
        const authHeader =  req.headers.authorization;


        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access token required"
            })
        }
        // A header looks like: "Bearer eyJ...".
        // Remove "Bearer " and keep only the token value.
        const token = authHeader.split(" ")[1];

        // Verify the token signature and expiration time.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Make the token data available to the next middleware or route.
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }

}
module.exports = authenticate;
