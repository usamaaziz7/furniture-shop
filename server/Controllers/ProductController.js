const Product = require('../Models/Product');

// Add review to a product
exports.addReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId, rating, comment } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const review = {
      user: userId,
      rating,
      comment,
      createdAt: new Date()
    };

    product.reviews.push(review);

    // Calculate average rating
    product.rating = (
      product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
    ).toFixed(1);

    await product.save();

    res.status(201).json({ success: true, message: 'Review added', review });
  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Create product
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountedPrice,
      category,
      thumbnail,
      galleryImages,
      size,
      rating
    } = req.body;

    const product = new Product({
      name,
      description,
      price,
      discountedPrice,
      category,
      thumbnail,
      galleryImages,
      size,
      rating
    });

    await product.save();

    res.status(201).json({ success: true, product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountedPrice,
      category,
      thumbnail,
      galleryImages,
      size,
      rating
    } = req.body;

    const updatedFields = {
      name,
      description,
      price,
      discountedPrice,
      category,
      thumbnail,
      galleryImages,
      size,
      rating
    };

    // Remove undefined fields (in case some are not sent)
    Object.keys(updatedFields).forEach(
      (key) => updatedFields[key] === undefined && delete updatedFields[key]
    );

    const product = await Product.findByIdAndUpdate(req.params.id, updatedFields, { new: true });

    if (!product)
      return res.status(404).json({ success: false, message: 'Product not found' });

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: 'Product not found' });

    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// getProductsByCategory
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;  // <-- Use 'category' to match the route param
    // Optionally use case-insensitive match:
    const products = await Product.find({
      category: { $regex: new RegExp('^' + category + '$', 'i') }
    });
    res.status(200).json({ success: true, products });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', success: false });
  }
};
