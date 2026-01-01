const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/like.controller');

router.post('/', ctrl.like);
router.get('/:id', ctrl.count);

module.exports = router;
