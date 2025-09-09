const jwt = require('jsonwebtoken'); // Use jwt directly instead of utils/jwt
const User = require('../models/User'); // imports user model from model function, use it to query db, check if user from the token exists

const authenticates = async (req, res, next) => { // authenticate is the middleware func that runs before protected routes, it checks if user has a valid token
    try {
        const token = req.header('Authorization')?.replace('Bearer ', ''); // gets token from request header - FIXED: added space after Bearer
        
        if (!token) {
            return res.status(401).json({message: 'No token provided'}); // if token not found send 401 unauthorized response
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // call jwt.verify to decode the token - FIXED: use jwt directly
        const user = await User.findById(decoded.userID); // use userID from decoded token to find user in db - FIXED: changed userId to userID
        
        if (!user) {
            return res.status(401).json({message: 'Invalid token'}); // if no user found in db return 401 unauthorized with invalid token
        }
        
        req.user = user;
        next();
        
    } catch (error) {
        console.log('Auth middleware error:', error.message); // Added logging for debugging
        res.status(401).json({message: 'Invalid token'});
    }
};

module.exports = authenticates; // FIXED: removed extra parentheses and typo