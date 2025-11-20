import express from 'express';
import { submitContactForm, getAllContactSubmissions } from '../controllers/contactController.js';
import { validateContact, handleValidationErrors } from '../middleware/validator.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// POST /api/contact - Submit contact form
router.post(
    '/',
    contactLimiter,
    validateContact,
    handleValidationErrors,
    submitContactForm
);

// GET /api/contact - Get all contact submissions (admin only in production)
router.get('/', getAllContactSubmissions);

export default router;
