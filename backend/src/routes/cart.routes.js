const router = require('express').Router();
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/cart.controller');
router.get('/', authenticate, ctrl.getCart);
router.post('/', authenticate, ctrl.addItem);
router.put('/:itemId', authenticate, ctrl.updateItem);
router.delete('/:itemId', authenticate, ctrl.removeItem);
module.exports = router;
