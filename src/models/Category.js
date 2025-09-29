const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  cat_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  }
}, {
  timestamps: true // automatically adds created_at and updated_at
});

module.exports = mongoose.model('Category', categorySchema);
