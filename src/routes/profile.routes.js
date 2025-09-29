const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile.controller');
const authenticate = require('../middlewares/auth');

// Public routes
router.get('/', profileController.getProfiles);
router.get('/:id', profileController.getProfile);
router.get('/user/:userId', profileController.getProfileByUserId);
router.get('/website/:websiteKey', profileController.getProfileByWebsiteKey);

// Protected routes (require authentication)
router.post('/', authenticate, profileController.createProfile);
router.put('/:id', authenticate, profileController.updateProfile);
router.delete('/:id', authenticate, profileController.deleteProfile);

module.exports = router;
