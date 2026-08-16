import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/user/data
// @desc    Get authenticated user's database records directly from MongoDB Atlas
router.get('/data', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('User Fetch Error:', error);
    return res.status(500).json({ success: false, message: 'Error retrieving user database records.' });
  }
});

// @route   PUT /api/user/update
// @desc    Update dynamic section data (profile, education, skills, exams, health, timeManagement) in MongoDB
router.put('/update', protect, async (req, res) => {
  try {
    const { key, data } = req.body;

    if (!key) {
      return res.status(400).json({ success: false, message: 'Data section key is required.' });
    }

    const userId = req.user._id;

    // Dynamically set sub-document node or update root field
    const updateField = {};
    updateField[key] = data;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateField },
      { new: true, runValidators: false }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User record not found in MongoDB.' });
    }

    return res.json({
      success: true,
      message: `${key} updated successfully in MongoDB Atlas!`,
      user: updatedUser,
    });
  } catch (error) {
    console.error('User Update Error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Error updating user data.' });
  }
});

export default router;
