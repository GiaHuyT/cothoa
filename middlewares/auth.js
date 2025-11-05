const checkLoginSession = async (req,res,next) => {
    if (req.session.username) {
        next()
    } else {
        res.redirect('/auth/login')
    }
} 

const checkSingleSession = () => (req,res,next) => {
    if (req.session && req.session.username && req.session.role == "admin") {
        next()
    } else {
        res.redirect('/auth/login')
        return;
    }

}

const checkMultipleSessions = (allowedRole) => (req, res, next) => {
    if (req.session && req.session.username && allowedRole.includes(req.session.role)) {
        next();
    } else {
        res.redirect('/auth/login')
        return;
    }
}

module.exports = {checkLoginSession, checkSingleSession, checkMultipleSessions}