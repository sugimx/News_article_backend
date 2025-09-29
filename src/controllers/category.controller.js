const { Category, Post } = require('../models');

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.aggregate([
      {
        $lookup: {
          from: 'posts',
          localField: '_id',
          foreignField: 'category_id',
          as: 'posts'
        }
      },
      {
        $addFields: {
          latestPosts: {
            $slice: [
              {
                $sortArray: {
                  input: '$posts',
                  sortBy: { createdAt: -1 }
                }
              },
              2
            ]
          }
        }
      },
      {
        $project: {
          cat_name: 1,
          createdAt: 1,
          updatedAt: 1,
          latestPosts: {
            _id: 1,
            title: 1,
            description: 1,
            image: 1,
            createdAt: 1,
            updatedAt: 1
          }
        }
      },
      {
        $sort: { createdAt: -1 }
      }
    ]);
    
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    const { cat_name } = req.body;
    if (!cat_name || typeof cat_name !== 'string' || !cat_name.trim()) {
      const error = new Error('cat_name is required');
      error.statusCode = 400;
      throw error;
    }

    const existing = await Category.findOne({ cat_name: cat_name.trim() });
    if (existing) {
      const error = new Error('Category already exists');
      error.statusCode = 409;
      throw error;
    }

    const doc = await Category.create({ cat_name: cat_name.trim() });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
};

exports.getCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const category = await Category.findById(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { cat_name } = req.body;
    
    if (!cat_name || typeof cat_name !== 'string' || !cat_name.trim()) {
      const error = new Error('cat_name is required');
      error.statusCode = 400;
      throw error;
    }

    const category = await Category.findById(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if new name already exists
    const existing = await Category.findOne({ 
      cat_name: cat_name.trim(), 
      _id: { $ne: id } 
    });
    if (existing) {
      const error = new Error('Category name already exists');
      error.statusCode = 409;
      throw error;
    }

    category.cat_name = cat_name.trim();
    await category.save();

    res.json({
      success: true,
      message: 'Category updated successfully',
      data: category
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const category = await Category.findById(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if category has posts
    const postsCount = await Post.countDocuments({ category_id: id });
    if (postsCount > 0) {
      const error = new Error('Cannot delete category with existing posts');
      error.statusCode = 400;
      throw error;
    }

    await Category.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};


