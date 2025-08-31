import express from 'express';
import { submitContactForm } from '../controllers/contactController';

const router = express.Router();

// Route for submitting the contact form
router.post('/contact', submitContactForm);

export default router;