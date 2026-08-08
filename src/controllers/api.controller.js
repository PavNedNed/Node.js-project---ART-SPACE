import { Router } from 'express';
import { getTopArtworks } from '../services/artwork.service.js';

const apiController = Router();

apiController.get('/artworks', async (req, res) => {
    const topArtworks = await getTopArtworks();

    res.json(topArtworks);
});

export default apiController;