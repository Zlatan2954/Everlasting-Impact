const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/comment.controller');

router.post('/', ctrl.add);
router.get('/:id', ctrl.getByArticle);

module.exports = router;
