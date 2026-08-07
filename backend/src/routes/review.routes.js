const router = require('express').Router();
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/review.controller');
router.get('/', ctrl.getAll);
router.post('/', authenticate, ctrl.create);
router.delete('/:id', authenticate, ctrl.remove);
module.exports = router;
