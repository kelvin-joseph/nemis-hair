const router = require('express').Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/auth.controller');

router.post('/register', [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 8 })], validate, ctrl.register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, ctrl.login);
router.post('/refresh', ctrl.refresh);
router.post('/logout', authenticate, ctrl.logout);
router.get('/me', authenticate, ctrl.getMe);
module.exports = router;
