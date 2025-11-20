import { auth } from '../config/firebase.js';

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // This is a placeholder for admin authentication
        // In production, you would verify credentials against Firebase Auth
        // For now, we'll just return a success message

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                email,
                // In production, return a JWT token here
                token: 'placeholder_token',
            },
        });
    } catch (error) {
        next(error);
    }
};

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split('Bearer ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'No token provided',
            });
        }

        // Verify token with Firebase Auth
        const decodedToken = await auth.verifyIdToken(token);

        req.user = decodedToken;
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Invalid or expired token',
        });
    }
};
