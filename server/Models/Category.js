const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  image: {
    type: String, // Image URL or file path
    default: null
  },
  description: {
    type: String,
    default: "Explore our collection." 
  }
});

module.exports = mongoose.model('Category', CategorySchema);
