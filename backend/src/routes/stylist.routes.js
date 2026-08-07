const router = require('express').Router();
const ctrl = require('../controllers/stylist.controller');
router.get('/', ctrl.getAll);
router.get('/:id/availability', ctrl.getAvailability);
module.exports = router;
