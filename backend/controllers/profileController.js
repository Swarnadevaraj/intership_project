const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
  try {
    // req.user set by auth middleware
    const user = req.user;
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name && !email) return res.status(400).json({ success: false, message: 'Nothing to update' });

    // check email uniqueness if email changed
    if (email && email !== req.user.email) {
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ success: false, message: 'Email already in use' });
    }

    const updated = await User.findByIdAndUpdate(req.userId, { $set: { ...(name && { name }), ...(email && { email }) } }, { new: true }).select('-password');
    res.json({ success: true, user: updated });
  } catch (err) {
    next(err);
  }
};
