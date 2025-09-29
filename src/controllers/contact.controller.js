const Contact = require('../models/Contact');

// Get all contact submissions
exports.getContacts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, subject } = req.query;

    const query = {};
    
    // Search in name, email, or message
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by subject
    if (subject) {
      query.subject = { $regex: subject, $options: 'i' };
    }

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      data: {
        contacts,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalContacts: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single contact by ID
exports.getContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const contact = await Contact.findById(id);
    
    if (!contact) {
      const error = new Error('Contact submission not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

// Create new contact submission
exports.createContact = async (req, res, next) => {
  try {
    const { name, phone, email, subject, message } = req.body;
    
    // Validation
    if (!name || !phone || !email || !subject || !message) {
      const error = new Error('All fields are required');
      error.statusCode = 400;
      throw error;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const error = new Error('Invalid email format');
      error.statusCode = 400;
      throw error;
    }

    // Validate phone number (basic validation)
    if (isNaN(phone) || phone.toString().length < 10) {
      const error = new Error('Invalid phone number');
      error.statusCode = 400;
      throw error;
    }

    const contact = new Contact({
      name: name.trim(),
      phone: parseInt(phone),
      email: email.toLowerCase().trim(),
      subject: subject.trim(),
      message: message.trim()
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Contact submission received successfully',
      data: contact
    });
  } catch (err) {
    next(err);
  }
};

// Update contact status (mark as read/unread)
exports.updateContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const contact = await Contact.findById(id);
    if (!contact) {
      const error = new Error('Contact submission not found');
      error.statusCode = 404;
      throw error;
    }

    // Add status field if it doesn't exist in schema
    // This is a custom field for tracking read/unread status
    if (status !== undefined) {
      contact.status = status;
      await contact.save();
    }

    res.json({
      success: true,
      message: 'Contact submission updated successfully',
      data: contact
    });
  } catch (err) {
    next(err);
  }
};

// Delete contact submission
exports.deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      const error = new Error('Contact submission not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Contact submission deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};

// Get contact statistics
exports.getContactStats = async (req, res, next) => {
  try {
    const totalContacts = await Contact.countDocuments();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayContacts = await Contact.countDocuments({
      createdAt: { $gte: today }
    });

    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekContacts = await Contact.countDocuments({
      createdAt: { $gte: thisWeek }
    });

    const thisMonth = new Date();
    thisMonth.setMonth(thisMonth.getMonth() - 1);
    const monthContacts = await Contact.countDocuments({
      createdAt: { $gte: thisMonth }
    });

    // Get contacts by subject
    const contactsBySubject = await Contact.aggregate([
      {
        $group: {
          _id: '$subject',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalContacts,
        todayContacts,
        weekContacts,
        monthContacts,
        contactsBySubject
      }
    });
  } catch (err) {
    next(err);
  }
};
