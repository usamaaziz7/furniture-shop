const CategoryModel = require('../Models/Category');



exports.createCategory = async (req, res) => {
  try {
    const { name, image , description} = req.body;

    const exists = await CategoryModel.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: 'Category already exists', success: false });
    }

    const category = new CategoryModel({ name, image ,description});
    await category.save();

    res.status(201).json({ message: 'Category created successfully', success: true, category });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', success: false });
  }
};


exports.getCategories = async (req, res) => {
  try {
    const categories = await CategoryModel.find();
    res.status(200).json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', success: false });
  }
};


exports.updateCategory = async (req, res) => {
  try {
    const { name, image ,description} = req.body;
    const category = await CategoryModel.findByIdAndUpdate(
      req.params.id,
      { name, image ,description},
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found', success: false });
    }

    res.status(200).json({ message: 'Category updated', success: true, category });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', success: false });
  }
};


exports.deleteCategory = async (req, res) => {
  try {
    const category = await CategoryModel.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found', success: false });
    }

    res.status(200).json({ message: 'Category deleted', success: true });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', success: false });
  }
};

