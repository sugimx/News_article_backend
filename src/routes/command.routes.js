const express = require('express');
const router = express.Router();
const commandController = require('../controllers/command.controller');
const authenticate = require('../middlewares/auth');

// Public routes
router.get('/', commandController.getCommands);
router.get('/:id', commandController.getCommand);
router.get('/profile/:profileId', commandController.getCommandsByProfile);
router.get('/website/:websiteId', commandController.getCommandsByWebsite);

// Protected routes (require authentication)
router.post('/', authenticate, commandController.createCommand);
router.put('/:id', authenticate, commandController.updateCommand);
router.delete('/:id', authenticate, commandController.deleteCommand);

module.exports = router;
