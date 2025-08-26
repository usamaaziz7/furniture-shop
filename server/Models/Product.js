const mongoose = require('mongoose');

//review
const ReviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  discountedPrice: { type: Number },
  category: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }, 
  thumbnail: { type: String, default: '' }, 
  galleryImages: [{ type: String }],       
  size: { type: String, default: '' },     // e.g. "L", "XL", "10x12"
  rating: { type: Number, min: 0, max: 5, default: 0 },
  createdAt: { type: Date, default: Date.now },
  reviews: [ReviewSchema]
});

module.exports = mongoose.model('Product', productSchema);