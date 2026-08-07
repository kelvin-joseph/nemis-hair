const router = require('express').Router();
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/payment.controller');
router.post('/initiate', authenticate, ctrl.initiate);
router.get('/:id', authenticate, ctrl.getPayment);
module.exports = router;
