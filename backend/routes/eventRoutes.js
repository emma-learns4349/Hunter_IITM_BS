const express = require('express');
const Event = require('../models/Event');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/events
// @desc    Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch events', error: error.message });
  }
});

// @route   GET /api/events/:id
// @desc    Get single event by slug id
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findOne({ id: req.params.id });
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch event details', error: error.message });
  }
});

// @route   POST /api/events/:id/register
// @desc    Register logged-in user for an event (with seat check)
router.post('/:id/register', protect, async (req, res) => {
  try {
    const event = await Event.findOne({ id: req.params.id });
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const userId = req.user._id;
    const alreadyRegistered = event.registeredUsers.some(
      (u) => u.toString() === userId.toString()
    );

    if (alreadyRegistered) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }

    if (event.registeredUsers.length >= event.seats) {
      return res.status(400).json({ message: 'Sorry, this event is full (no seats left)' });
    }

    event.registeredUsers.push(userId);
    await event.save();

    await User.findByIdAndUpdate(userId, { $addToSet: { registeredEvents: event._id } });

    res.json({
      registered: true,
      registeredCount: event.registered,
      message: 'Successfully registered for the event!',
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});

// @route   POST /api/events (Admin Create Event)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, category, eligibility, date, venue, seats, club, deadline, image, description } = req.body;
    const id = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    const event = await Event.create({
      id,
      title,
      category,
      eligibility: eligibility || 'Open to All',
      date,
      venue,
      seats: Number(seats),
      club,
      deadline,
      image: image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      description,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create event', error: error.message });
  }
});

// @route   GET /api/events/:id/participants (Admin View Participants)
router.get('/:id/participants', protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.findOne({ id: req.params.id }).populate(
      'registeredUsers',
      'name rollNo email programme house'
    );
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({
      eventTitle: event.title,
      seats: event.seats,
      registeredCount: event.registered,
      participants: event.registeredUsers,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load participants', error: error.message });
  }
});

// @route   DELETE /api/events/:id (Admin Delete Event)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({ id: req.params.id });
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete event', error: error.message });
  }
});

module.exports = router;