const mongoose = require('mongoose');

module.exports = mongoose.model('Subject', new mongoose.Schema({
  subjectCode: String,
  subjectName: String,
  semester: Number,
  credits: Number,
  department: String
}));
