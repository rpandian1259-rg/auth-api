

// Allow a route to be used only by one or more specific roles.
const checkRole = (...allowRole) => {

    return (req, res, next) => {
        // authenticate must run before this middleware so req.user exists.
        if ( !allowRole.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access permission denied"
            });
        }
        next();
    }

};
module.exports = checkRole;
