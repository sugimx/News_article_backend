const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contact.controller');
const authenticate = require('../middlewares/auth');

// Public routes
router.post('/', contactController.createContact);

// Protected routes (require authentication)
router.get('/', authenticate, contactController.getContacts);
router.get('/stats', authenticate, contactController.getContactStats);
router.get('/:id', authenticate, contactController.getContact);
router.put('/:id', authenticate, contactController.updateContact);
router.delete('/:id', authenticate, contactController.deleteContact);

module.exports = router;
