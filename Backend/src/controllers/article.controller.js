const Article = require('/Backend/src/models/Article');

exports.create = async (req, res) => {
  const article = await Article.create(req.body);
  res.status(201).json(article);
};

exports.getAll = async (req, res) => {
  const articles = await Article.find({ published: true }).sort({ createdAt: -1 });
  res.json(articles);
};

exports.getOne = async (req, res) => {
  const article = await Article.findById(req.params.id);
  res.json(article);
};

exports.update = async (req, res) => {
  const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(article);
};

exports.delete = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: 'Article supprimé' });
};
