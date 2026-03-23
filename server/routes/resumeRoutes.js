import express from 'express';
import { saveResume, getLatestResume } from '../controllers/resumeController.js';

const router = express.Router();

// GET /api/resume/latest
router.get('/latest', getLatestResume);

// POST /api/resume
router.post('/', saveResume);

export default router;
