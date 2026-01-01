const mongoose = require('mongoose');

const LikeSchema = new mongoose.Schema({
  articleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article'
  },
  ip: String
});

module.exports = mongoose.model('Like', LikeSchema);
