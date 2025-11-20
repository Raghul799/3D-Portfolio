import { db } from '../config/firebase.js';

export const submitContactForm = async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        const contactData = {
            name,
            email,
            message,
            submittedAt: new Date().toISOString(),
            read: false,
            ip: req.ip || req.connection.remoteAddress,
        };

        const docRef = await db.collection('contact_submissions').add(contactData);

        res.status(201).json({
            success: true,
            message: 'Contact form submitted successfully',
            data: {
                id: docRef.id,
                ...contactData,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const getAllContactSubmissions = async (req, res, next) => {
    try {
        const contactRef = db.collection('contact_submissions');
        const snapshot = await contactRef.orderBy('submittedAt', 'desc').get();

        if (snapshot.empty) {
            return res.status(404).json({
                success: false,
                message: 'No contact submissions found',
            });
        }

        const submissions = [];
        snapshot.forEach((doc) => {
            submissions.push({
                id: doc.id,
                ...doc.data(),
            });
        });

        res.status(200).json({
            success: true,
            count: submissions.length,
            data: submissions,
        });
    } catch (error) {
        next(error);
    }
};
