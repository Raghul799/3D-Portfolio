import { db } from '../config/firebase.js';

export const getAllProjects = async (req, res, next) => {
    try {
        const projectsRef = db.collection('projects');
        const snapshot = await projectsRef.orderBy('order', 'asc').get();

        if (snapshot.empty) {
            return res.status(404).json({
                success: false,
                message: 'No projects found',
            });
        }

        const projects = [];
        snapshot.forEach((doc) => {
            projects.push({
                id: doc.id,
                ...doc.data(),
            });
        });

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    } catch (error) {
        next(error);
    }
};

export const getProjectById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const projectRef = db.collection('projects').doc(id);
        const doc = await projectRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Project not found',
            });
        }

        res.status(200).json({
            success: true,
            data: {
                id: doc.id,
                ...doc.data(),
            },
        });
    } catch (error) {
        next(error);
    }
};
