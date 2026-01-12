const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const salt=process.env.salt;

exports.register = async (req, res) => {
  try {
    
    const user = await User.create({
      ...req.body,
      password: await bcrypt.hash(req.body.password, salt)
    });
    res.json({ message: 'Registered', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !await bcrypt.compare(req.body.password, user.password))
      return res.status(400).json({ message: 'Invalid credentials' });

    if (user.role === 'student' && !user.isApproved)
      return res.status(403).json({ message: 'Not approved' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
