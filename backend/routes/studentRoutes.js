const express = require('express');
const User = require('../models/User');
const Event = require('../models/Event');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/student/dashboard
// @desc    Get logged-in student's profile, joined clubs, registered events & upcoming events
router.get('/dashboard', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('joinedClubs')
      .populate('registeredEvents');

    if (!user) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const upcomingEvents = await Event.find().sort({ createdAt: -1 }).limit(3);

    res.json({
      profile: {
        _id: user._id,
        name: user.name,
        rollNo: user.rollNo,
        email: user.email,
        role: user.role,
        programme: user.programme,
        house: user.house,
        avatar: user.avatar,
      },
      joinedClubs: user.joinedClubs || [],
      registeredEvents: user.registeredEvents || [],
      upcomingEvents,
      stats: {
        eventsRegistered: user.registeredEvents ? user.registeredEvents.length : 0,
        clubsJoined: user.joinedClubs ? user.joinedClubs.length : 0,
        activitiesParticipated: user.registeredEvents ? user.registeredEvents.length : 0,
        housePoints: (user.registeredEvents ? user.registeredEvents.length : 0) * 30,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load student dashboard', error: error.message });
  }
});

module.exports = router;