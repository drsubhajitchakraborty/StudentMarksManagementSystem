const StudentProfile = require('../models/StudentProfile');
const Marks = require('../models/Marks');
const Subject = require('../models/Subject');

exports.profile = async (req, res) => {
  try{
  res.json(await StudentProfile.findOne({ user: req.user.id }));}
  catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.marks = async (req, res) => {
  try{
  const profile = await StudentProfile.findOne({ user: req.user.id });
  res.json(await Marks.find({ student: profile._id }).populate('subject'));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.result = async (req, res) => {
  try{
  const profile = await StudentProfile.findOne({ user: req.user.id });
  res.json(await Marks.find({ student: profile._id }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.subjects = async (req, res) => {
  try{
  const profile = await StudentProfile.findOne({ user: req.user.id });
  res.json(await Subject.find({
    semester: profile.semester,
    department: profile.department
  }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
