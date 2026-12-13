const express = require('express');
const Club = require('../models/Club');
const Event = require('../models/Event');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/clubs
// @desc    Get all clubs
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().sort({ name: 1 });
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch clubs', error: error.message });
  }
});

// @route   GET /api/clubs/:id
// @desc    Get single club by slug id + its upcoming events
router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findOne({ id: req.params.id });
    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    const clubEvents = await Event.find({ club: club.name });
    res.json({ club, events: clubEvents });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch club details', error: error.message });
  }
});

// @route   POST /api/clubs/:id/join
// @desc    Toggle join/leave club for logged-in student
router.post('/:id/join', protect, async (req, res) => {
  try {
    const club = await Club.findOne({ id: req.params.id });
    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    const userId = req.user._id;
    const isMember = club.membersList.some((m) => m.toString() === userId.toString());

    if (isMember) {
      // Leave club
      club.membersList = club.membersList.filter((m) => m.toString() !== userId.toString());
      await User.findByIdAndUpdate(userId, { $pull: { joinedClubs: club._id } });
    } else {
      // Join club
      club.membersList.push(userId);
      await User.findByIdAndUpdate(userId, { $addToSet: { joinedClubs: club._id } });
    }

    await club.save();
    res.json({
      joined: !isMember,
      members: club.members,
      message: !isMember ? `Joined ${club.name}!` : `Left ${club.name}`,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update club membership', error: error.message });
  }
});

// @route   POST /api/clubs (Admin Create Club)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, tagline, category, facultyMentor, description, banner } = req.body;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const exists = await Club.findOne({ id });
    if (exists) {
      return res.status(400).json({ message: 'A club with this name already exists' });
    }

    const club = await Club.create({
      id,
      name,
      tagline,
      category,
      facultyMentor,
      description,
      banner: banner || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    });

    res.status(201).json(club);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create club', error: error.message });
  }
});

// @route   DELETE /api/clubs/:id (Admin Delete Club)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const club = await Club.findOneAndDelete({ id: req.params.id });
    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }
    res.json({ message: 'Club deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete club', error: error.message });
  }
});

module.exports = router;