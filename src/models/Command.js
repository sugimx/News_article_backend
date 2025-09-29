const mongoose = require('mongoose');

const commandSchema = new mongoose.Schema({
  command: {
    type: String,
    required: true,
    trim: true
  },
  profile_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true // ManyToOne relationship
  },
  website_id: {
    type: String,
    required: false,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true // automatically adds created_at and updated_at
});

module.exports = mongoose.model('Command', commandSchema);
