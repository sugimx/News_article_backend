const { Post, Category, Profile } = require('../models');

// Get all posts with pagination and filtering
exports.getPosts = async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      category_id, 
      archives, 
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const query = {};
    
    // Filter by category
    if (category_id) {
      query.category_id = category_id;
    }
    
    // Filter by archives status
    if (archives !== undefined) {
      query.archives = archives === 'true';
    }
    
    // Search in title and description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const posts = await Post.find(query)
      .populate('category_id', 'cat_name')
      .populate('profile_id', 'profile_pic website_key')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Post.countDocuments(query);

    res.json({
      success: true,
      data: {
        posts,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalPosts: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single post by ID
exports.getPost = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findById(id)
      .populate('category_id', 'cat_name')
      .populate('profile_id', 'profile_pic website_key user_id');
    
    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

// Create new post
exports.createPost = async (req, res, next) => {
  try {
    const { title, description, image, archives, category_id, profile_id } = req.body;
    
    // Validation
    if (!title || !description || !category_id) {
      const error = new Error('Title, description, and category_id are required');
      error.statusCode = 400;
      throw error;
    }

    // Verify category exists
    const category = await Category.findById(category_id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    // Verify profiles exist if provided
    if (profile_id && profile_id.length > 0) {
      const profiles = await Profile.find({ _id: { $in: profile_id } });
      if (profiles.length !== profile_id.length) {
        const error = new Error('One or more profiles not found');
        error.statusCode = 404;
        throw error;
      }
    }

    const post = new Post({
      title: title.trim(),
      description: description.trim(),
      image: image || null,
      archives: archives || false,
      category_id,
      profile_id: profile_id || []
    });

    await post.save();
    
    // Populate the created post
    await post.populate('category_id', 'cat_name');
    await post.populate('profile_id', 'profile_pic website_key');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: post
    });
  } catch (err) {
    next(err);
  }
};

// Update post
exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, image, archives, category_id, profile_id } = req.body;
    
    const post = await Post.findById(id);
    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      throw error;
    }

    // Verify category exists if provided
    if (category_id) {
      const category = await Category.findById(category_id);
      if (!category) {
        const error = new Error('Category not found');
        error.statusCode = 404;
        throw error;
      }
    }

    // Verify profiles exist if provided
    if (profile_id && profile_id.length > 0) {
      const profiles = await Profile.find({ _id: { $in: profile_id } });
      if (profiles.length !== profile_id.length) {
        const error = new Error('One or more profiles not found');
        error.statusCode = 404;
        throw error;
      }
    }

    // Update fields
    if (title !== undefined) post.title = title.trim();
    if (description !== undefined) post.description = description.trim();
    if (image !== undefined) post.image = image;
    if (archives !== undefined) post.archives = archives;
    if (category_id !== undefined) post.category_id = category_id;
    if (profile_id !== undefined) post.profile_id = profile_id;

    await post.save();
    
    // Populate the updated post
    await post.populate('category_id', 'cat_name');
    await post.populate('profile_id', 'profile_pic website_key');

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: post
    });
  } catch (err) {
    next(err);
  }
};

// Delete post
exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findByIdAndDelete(id);
    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};

// Archive/Unarchive post
exports.toggleArchive = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findById(id);
    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      throw error;
    }

    post.archives = !post.archives;
    await post.save();
    
    await post.populate('category_id', 'cat_name');
    await post.populate('profile_id', 'profile_pic website_key');

    res.json({
      success: true,
      message: `Post ${post.archives ? 'archived' : 'unarchived'} successfully`,
      data: post
    });
  } catch (err) {
    next(err);
  }
};

// Get posts by category
exports.getPostsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const category = await Category.findById(categoryId);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    const posts = await Post.find({ category_id: categoryId })
      .populate('category_id', 'cat_name')
      .populate('profile_id', 'profile_pic website_key')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Post.countDocuments({ category_id: categoryId });

    res.json({
      success: true,
      data: {
        category,
        posts,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalPosts: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};
