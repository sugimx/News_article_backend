const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  website_key: {
    type: String,
    trim: true,
    unique: true
  },
  profile_pic: {
    type: String,
    default: null
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // OneToOne relationship
  }
}, {
  timestamps: true // automatically adds created_at and updated_at
});

module.exports = mongoose.model('Profile', profileSchema);
