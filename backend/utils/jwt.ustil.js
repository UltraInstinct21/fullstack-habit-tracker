require('dotenv').config();
const jwt = require('jsonwebtoken');

const jwtSecret = process.env.JWT_SECRET?.trim() || 'jwt-dev-secret';

exports.generateToken = (user) => {
  return jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    jwtSecret,
    { expiresIn: '1d' }
  );
};
                 