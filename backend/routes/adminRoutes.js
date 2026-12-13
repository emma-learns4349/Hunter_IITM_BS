const express = require('express');
const User = require('../models/User');
const Event = require('../models/Event');
const Club = require('../models/Club');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/admin/stats
// @desc    Get live dashboard counts & house participation breakdown
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const [totalStudents, totalEvents, activeClubs, events, students] = await Promise.all([
      User.countDocuments({ role: 'Student' }),
      Event.countDocuments(),
      Club.countDocuments(),
      Event.find(),
      User.find({ role: 'Student' }).select('house'),
    ]);

    const totalParticipants = events.reduce(
      (sum, ev) => sum + (ev.registeredUsers ? ev.registeredUsers.length : 0),
      0
    );

    // Calculate live participation % by house
    const houseCounts = {};
    students.forEach((s) => {
      const h = s.house || 'Other';
      houseCounts[h] = (houseCounts[h] || 0) + 1;
    });

    const palette = ['#6E1418', '#C6923A', '#8B4513', '#D2A679', '#A5694F'];
    const houseParticipation = Object.entries(houseCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count], idx) => ({
        name,
        percent: totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0,
        color: palette[idx % palette.length],
      }));

    res.json({
      totalStudents,
      totalEvents,
      totalParticipants,
      activeClubs,
      houseParticipation,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch admin stats', error: error.message });
  }
});

module.exports = router;