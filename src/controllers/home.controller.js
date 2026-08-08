import { Router } from 'express';
import { getLatest } from '../services/artwork.service.js';

const homeController = Router();

homeController.get('/', async (req, res) => {
    const artworks = await getLatest();

    res.render('home', { artworks });
});

export default homeController;