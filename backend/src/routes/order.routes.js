const router = require('express').Router();
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/order.controller');
router.post('/', authenticate, ctrl.createOrder);
router.get('/my', authenticate, ctrl.getMyOrders);
module.exports = router;
