const mongoose = require('mongoose');

const LOCAL_FALLBACK = 'mongodb://127.0.0.1:27017/dbblog';

const dbConnection = () => {
  const fromEnv = process.env.MONGODB_URI?.trim();
  const dbURI = fromEnv || LOCAL_FALLBACK;

  if (!fromEnv) {
    console.warn(
      '[mongo] MONGODB_URI is not set; using local MongoDB. Set MONGODB_URI in .env for Atlas.'
    );
  }

  return mongoose.connect(dbURI);
};

module.exports = dbConnection;
