const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { protect } = require('../middlewares/protect');
const { getFrontendUrl } = require('../config/env');

const passport = require('passport');

function requireGoogleAuth(req, res, next) {
    if (!passport.ensureGoogleStrategy()) {
        return res.status(503).json({ message: 'Google OAuth is not configured' });
    }
    next();
}

router.post('/register', authController.register)
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// Google OAuth routes
router.get('/google',
    requireGoogleAuth,
    (req, res, next) => passport.authenticate('google', { scope: ['profile', 'email'], session: false })(req, res, next));

router.get('/google/callback',
    requireGoogleAuth,
    (req, res, next) => passport.authenticate('google', {
        failureRedirect: `${getFrontendUrl()}/login?error=auth_failed`,
        session: false
    })(req, res, next),
    authController.googleCallback);

// Get current user route
router.get('/current-user', protect, (req, res) => {
    res.json(req.user);
});

module.exports = router;