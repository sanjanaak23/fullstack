const JWT = require('jsonwebtoken');

const jwtAuth = (req, res, next) => {
    const token = (req.cookies && req.cookies.token) || null;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'not authorized'
        });
    }
    
    try{
        const playload= JWT.verify(token, process.env.SECRET);
        req.user= {id: playload._id, email: playload.email};
    }
    catch(e){
        return res.status(401).json({
            success: false,
            message: e.message
        });
    }
    next();
}

module.exports = jwtAuth;