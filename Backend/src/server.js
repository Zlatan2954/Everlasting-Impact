const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/articles', require('./routes/article.routes'));
app.use('/api/likes', require('./routes/like.routes'));
app.use('/api/comments', require('./routes/comment.routes'));
app.use('/api/upload', require('./routes/upload.routes'));


app.get('/', (req, res) => {
  res.send('API Everlasting Impact en ligne 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🔥 Serveur lancé sur http://localhost:${PORT} - server.js:27`)
);
