const express = require('express');
const multer = require('../config/multer');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', auth, multer.single('file'), (req, res) => {
  res.json({ file: `/uploads/${req.file.filename}` });
});

module.exports = router;
