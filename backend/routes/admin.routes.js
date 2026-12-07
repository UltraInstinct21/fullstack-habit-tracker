const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/protect');
const { admin } = require('../middlewares/admin');
const adminController = require('../controllers/admin.controller');

router.get('/users', protect, admin, adminController.getAllUsers);
router.patch('/make-admin', protect, admin, adminController.makeAdmin);

module.exports = router;
