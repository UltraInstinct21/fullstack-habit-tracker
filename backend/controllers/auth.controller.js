const authService = require('../services/auth.services');
const jwtUtil = require('../utils/jwt.ustil'); // For generating tokens for OAuth users
const { getFrontendUrl, getAuthCookieOptions } = require('../config/env');

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!(username && email && password)) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // register returns a JWT token
        const token = await authService.register(username, email, password);

        // set cookie (same options as login)
        res.cookie("token", token, getAuthCookieOptions(req));

        res.status(201).json({
            message: "User registered successfully",
            token
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!(email && password)) {
            return res.status(400).json({ message: "All input is required" });
        }

        const token = await authService.login(email, password);

        res.cookie("token", token, getAuthCookieOptions(req));

        res.json({ token });

    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

exports.googleCallback = (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Authentication failed" });
        }

        // Generate JWT for the Google User
        const token = jwtUtil.generateToken(req.user);

        // Set the JWT cookie
        res.cookie("token", token, getAuthCookieOptions(req));

        // Redirect back to frontend dashboard with token
        res.redirect(`${getFrontendUrl()}/habits?token=${token}`);

    } catch (error) {
        console.error(JSON.stringify({ message: 'Google callback error', error: error?.message || String(error), stack: error?.stack }));
        res.status(500).json({ message: error.message });
    }
};

exports.logout = async (req, res) => {
    const { expires, ...clearOpts } = getAuthCookieOptions(req);
    res.clearCookie("token", clearOpts);
    res.json({ message: "Logged out" });
}

