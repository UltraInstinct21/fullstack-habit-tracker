require('dotenv').config();
const jwt = require('jsonwebtoken');
const { getJwtSecret } = require('../config/env');

exports.generateToken = (user) => {
  return jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    getJwtSecret(),
    { expiresIn: '1d' }
  );
};
                 