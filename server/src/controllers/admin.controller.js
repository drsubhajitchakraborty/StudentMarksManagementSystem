const User = require('../models/User');
const Marks = require('../models/Marks');

exports.approveStudent = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.json({ message: 'Approved' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.pendingStudents = async (req, res) => {
  try {
    res.json(await User.find({ role: 'student', isApproved: false }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.allStudents = async (req, res) => {
  try {
    res.json(await User.find({ role: 'student' }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.uploadMarks = async (req, res) => {
  try {
    const { marks } = req.body;
    const total = marks.theory + marks.practical + marks.assignment;
    const percentage = total / 3;
    const grade = percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'F';

    res.json(await Marks.create({
      ...req.body,
      totalMarks: total,
      percentage,
      grade
    }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateMarks = async (req, res) => {
  try {
    res.json(await Marks.findByIdAndUpdate(req.params.id, req.body, { new: true }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteMarks = async (req, res) => {
  try {
    await Marks.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.marksReport = async (req, res) => {
  try {
    res.json(await Marks.find().populate('student subject'));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
