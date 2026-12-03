const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.route('/me')
  .get(auth, authController.me)
  .put(auth, authController.updateProfile);

module.exports = router;
