const Like = require('../models/Like');

exports.like = async (req, res) => {
  const { articleId } = req.body;
  const ip = req.ip;

  const exists = await Like.findOne({ articleId, ip });
  if (exists) return res.json({ message: 'Déjà liké' });

  await Like.create({ articleId, ip });
  const count = await Like.countDocuments({ articleId });
  res.json({ likes: count });
};

exports.count = async (req, res) => {
  const count = await Like.countDocuments({ articleId: req.params.id });
  res.json({ likes: count });
};
