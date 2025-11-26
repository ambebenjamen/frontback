const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.SECRET_KEY;
const generateToken = (data) => {
    const token = jwt.sign(data, SECRET_KEY, {expiresIn: '1h'});
    try {
        
        return token;
    } catch (error) {
        throw new Error('Token generation failed');
    }
};
const verifyToken = (token) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        return false;
    }
};
module.exports = {
  generateToken,
  verifyToken,
};


