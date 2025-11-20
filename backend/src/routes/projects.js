import express from 'express';
import { getAllProjects, getProjectById } from '../controllers/projectsController.js';

const router = express.Router();

// GET /api/projects - Get all projects
router.get('/', getAllProjects);

// GET /api/projects/:id - Get project by ID
router.get('/:id', getProjectById);

export default router;
