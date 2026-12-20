

const checkRole = (...allowRole) => {

    return (req, res, next) => {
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