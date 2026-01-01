const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connecté - db.js:6');
  } catch (error) {
    console.error('❌ Erreur MongoDB - db.js:8', error);
    process.exit(1);
  }
};

module.exports = connectDB;
