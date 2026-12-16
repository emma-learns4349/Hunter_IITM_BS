const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // matches frontend slug e.g. 'astronomy-workshop'
  title: { type: String, required: true },
  category: { type: String, enum: ['Technical', 'Cultural', 'Sports', 'Workshop'], required: true },
  eligibility: { type: String, default: 'Open to All' },
  date: { type: String, required: true },
  venue: { type: String, required: true },
  seats: { type: Number, required: true, min: 1 },
  club: { type: String, required: true },
  deadline: { type: String, required: true },
  image: { type: String, default: '' },
  description: { type: String, required: true },
  registeredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

eventSchema.virtual('registered').get(function () {
  return this.registeredUsers ? this.registeredUsers.length : 0;
});
eventSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);