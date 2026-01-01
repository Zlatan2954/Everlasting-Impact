const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  articleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article'
  },
  author: String,
  message: String
}, { timestamps: true });

module.exports = mongoose.model('Comment', CommentSchema);
