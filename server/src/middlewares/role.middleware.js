module.exports = role => (req, res, next) => {
  try {
  if (req.user.role !== role)
    return res.status(403).json({ message: 'Forbidden' });
  next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
