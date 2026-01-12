const mongoose = require('mongoose');

module.exports = mongoose.model('StudentProfile', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rollNumber: String,
  department: String,
  semester: Number,
  enrollmentDate: Date,
  contactNumber: String,
  address: String
}));
