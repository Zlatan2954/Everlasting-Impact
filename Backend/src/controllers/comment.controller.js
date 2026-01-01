const Comment = require('../models/Comment');

exports.add = async (req, res) => {
  const comment = await Comment.create(req.body);
  res.status(201).json(comment);
};

exports.getByArticle = async (req, res) => {
  const comments = await Comment.find({ articleId: req.params.id })
    .sort({ createdAt: -1 });
  res.json(comments);
};
