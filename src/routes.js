import { Router } from 'express';

import homeController from './controllers/home.controller.js';
import authController from './controllers/auth.controller.js';
import artworkController from './controllers/artwork.controller.js';
import apiController from './controllers/api.controller.js';

const routes = Router();

routes.use('/', homeController);
routes.use('/auth', authController);
routes.use('/artwork', artworkController);

// API ROUTES
routes.use('/api', apiController);

// 404 route
routes.use((req, res) => {
    res.status(404).render('404');
});

export default routes;