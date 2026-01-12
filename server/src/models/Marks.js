const mongoose = require('mongoose');

module.exports = mongoose.model('Marks', new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentProfile' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  marks: {
    theory: Number,
    practical: Number,
    assignment: Number
  },
  totalMarks: Number,
  percentage: Number,
  grade: String,
  examType: { type: String, enum: ['Mid-term', 'Final'] },
  academicYear: String
}, { timestamps: true }));
