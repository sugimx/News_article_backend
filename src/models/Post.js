const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  image: {
    type: String,
    default: null
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  archives: {
    type: Boolean,
    default: false
  },
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true // ManyToOne relationship
  },
  profile_id: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile'
  }] // ManyToMany relationship
}, {
  timestamps: true // automatically adds created_at and updated_at
});

module.exports = mongoose.model('Post', postSchema);
