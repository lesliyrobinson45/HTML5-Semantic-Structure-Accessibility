/**
 * Contact Routes
 * API endpoints for handling contact form submissions
 */

const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Contact = require("../models/Contact");

/**
 * POST /api/contact
 * Submit contact form data
 */
router.post(
  "/contact",
  [
    // Validation middleware
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be between 2 and 100 characters")
      .escape(), // XSS protection

    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Please provide a valid email address")
      .normalizeEmail(),

    body("subject")
      .trim()
      .notEmpty()
      .withMessage("Subject is required")
      .isLength({ min: 5, max: 200 })
      .withMessage("Subject must be between 5 and 200 characters")
      .escape(),

    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message is required")
      .isLength({ min: 10, max: 1000 })
      .withMessage("Message must be between 10 and 1000 characters")
      .escape()
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array()
        });
      }

      // Create new contact submission
      const { name, email, subject, message } = req.body;
      const contact = new Contact({
        name,
        email,
        subject,
        message
      });

      // Save to MongoDB
      await contact.save();

      // Success response
      res.status(201).json({
        success: true,
        message: "Message sent successfully! We'll get back to you soon.",
        data: {
          id: contact._id,
          submittedAt: contact.createdAt
        }
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit message. Please try again later."
      });
    }
  }
);

/**
 * GET /api/contacts (Optional - for admin purposes)
 * Retrieve all contact submissions
 */
router.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    console.error("Fetch contacts error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve contacts"
    });
  }
});

module.exports = router;
