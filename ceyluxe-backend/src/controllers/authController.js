import { auth } from '../config/firebase.js';
import jwt from 'jsonwebtoken';

export const authController = {
  // Admin login
  async login(req, res, next) {
    try {
      const { idToken } = req.body;

      if (!idToken) {
        return res.status(400).json({
          success: false,
          error: 'ID token is required'
        });
      }

      // Verify Firebase ID token
      const decodedToken = await auth.verifyIdToken(idToken);
      
      // Check if user is admin (you can customize this logic)
      const adminEmails = process.env.ADMIN_EMAILS?.split(',') || [];
      if (!adminEmails.includes(decodedToken.email)) {
        return res.status(403).json({
          success: false,
          error: 'Access denied. Admin privileges required.'
        });
      }

      // Generate JWT token
      const jwtToken = jwt.sign(
        {
          uid: decodedToken.uid,
          email: decodedToken.email,
          role: 'admin',
          firebaseToken: idToken
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.json({
        success: true,
        data: {
          token: jwtToken,
          user: {
            uid: decodedToken.uid,
            email: decodedToken.email,
            role: 'admin'
          }
        },
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Verify token
  async verifyToken(req, res, next) {
    try {
      // Token is already verified by auth middleware
      res.json({
        success: true,
        data: {
          user: req.user,
          valid: true
        },
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Logout (client-side token removal)
  async logout(req, res, next) {
    try {
      res.json({
        success: true,
        data: { message: 'Logged out successfully' },
        error: null
      });
    } catch (error) {
      next(error);
    }
  }
};