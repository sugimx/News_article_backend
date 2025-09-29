const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const authenticate = require('../middlewares/auth');

// Public: list categories
router.get('/', categoryController.getCategories);

// Protected: create category
router.post('/', authenticate, categoryController.createCategory);

// Public: get single category
router.get('/:id', categoryController.getCategory);

// Protected: update and delete category
router.put('/:id', authenticate, categoryController.updateCategory);
router.delete('/:id', authenticate, categoryController.deleteCategory);

module.exports = router;


