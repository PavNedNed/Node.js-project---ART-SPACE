import { Router } from 'express';
import * as z from 'zod';
import { createUserSchema, loginUserSchema } from '../schemas/auth.schema.js';
import { getErrorMessage } from '../utils/error.utils.js';
import { register, login } from '../services/auth.service.js';
import { createAuthToken } from '../utils/token.utils.js';
import { isAuthenticated, isGuest } from '../middlewares/auth.middleware.js';


const authController = Router();

authController.get('/register', isGuest, (req, res) => {
    res.render('auth/register');
});

authController.post('/register', isGuest, async (req, res) => {
    // console.log(req.body);

    try{
        const userData = await createUserSchema.parseAsync(req.body);
        console.log("Successfully validated user data:");
        console.log(userData);

        const result = await register(userData);

        const token = createAuthToken(result);

        res.cookie('auth', token, { httpOnly: true });

        res.redirect('/');
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        console.log(errorMessage);
        res.status(400).render('auth/register', { error: errorMessage, data: req.body })
    }
});

authController.get('/login', isGuest, (req, res) => {
    res.render('auth/login');
});

authController.post('/login', isGuest, async (req, res) => {
    try {
        // dobavka
        const userData = await loginUserSchema.parseAsync(req.body);

        const { email, password } = userData; // vmesto req.body

        const user = await login(email, password);

        const token = createAuthToken(user);
        // console.log("Token created:", token);

        res.cookie('auth', token, { httpOnly: true });

        res.redirect('/');
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        res.status(400).render('auth/login', { error: errorMessage, data: req.body });
    }
});

authController.get('/logout', isAuthenticated, (req, res) => {
    res.clearCookie('auth');
    res.redirect('/');
});

export default authController;