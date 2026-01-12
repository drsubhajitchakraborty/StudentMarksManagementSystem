const mongoose = require('mongoose');

module.exports = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    res.send('Database connection failed!!');
    console.log('MongoDB connection failed', error);
  }
};