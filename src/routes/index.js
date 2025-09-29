const express = require('express');
const router = express.Router();

router.use('/users', require('./user.routes'));
router.use('/categories', require('./category.routes'));
router.use('/posts', require('./post.routes'));
router.use('/profiles', require('./profile.routes'));
router.use('/contacts', require('./contact.routes'));
router.use('/commands', require('./command.routes'));

module.exports = router;
