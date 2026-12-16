const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // matches frontend slug e.g. 'coding-club'
  name: { type: String, required: true, unique: true },
  tagline: { type: String, required: true },
  category: { type: String, enum: ['Technical', 'Cultural', 'Sports', 'Other'], required: true },
  facultyMentor: { type: String, required: true },
  description: { type: String, required: true },
  banner: { type: String, default: '' },
  iconType: { type: String, default: 'code' },
  baseMemberCount: { type: Number, default: 0 }, // preserves realistic demo count + live joins
  membersList: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

clubSchema.virtual('members').get(function () {
  return this.baseMemberCount + (this.membersList ? this.membersList.length : 0);
});
clubSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Club', clubSchema);