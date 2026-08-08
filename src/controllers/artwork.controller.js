import { Router } from 'express';
import { isAuthenticated } from '../middlewares/auth.middleware.js';
import { getErrorMessage } from '../utils/error.utils.js';
import { createArtworkSchema } from '../schemas/artwork.schema.js';
import { create, getAll, getById, like, remove, update, getTopArtworks, getAllSearches, getUserWhoLikedArtwork } from '../services/artwork.service.js';

const artworkController = Router();

// OPTIONS
function getCertificateOptions(artwork = {}) {
    const stages = ['Select option', 'Yes', 'No'];
    
    const options = stages.map(stage => ({
        value: stage,
        selected: artwork.certificate === stage ? 'selected' : '',
    }));

    console.log("artwork.certificate", artwork.certificate);

    return options;
}

artworkController.get('/catalog', async (req, res) => {
    const artworks = await getAll();

    res.render('artwork/catalog', { artworks });
    
});

artworkController.get('/search', async (req, res) => {
    const filter = req.query

    // vajno 
    const artworks = await getAllSearches(filter);

    res.render('artwork/search', { artworks, filter});
    
});

artworkController.get('/create', isAuthenticated, (req, res) => {
    res.render('artwork/create', { certificateOptions: getCertificateOptions(req.body)});
});

artworkController.post('/create', isAuthenticated, async (req, res) => {
    const userId = req.user.id;
    console.log("userID: ", userId);

    try {
        const artworkData = await createArtworkSchema.parseAsync(req.body);

        // moje bez promenlivata ... vij
        const result = await create(artworkData, userId);

        // console.log(artworkData);

        res.redirect('/');
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        console.log(errorMessage);

        return res.status(400).render('artwork/create', { error: errorMessage, artwork: req.body, certificateOptions: getCertificateOptions(req.body)});
    }
});

artworkController.get('/:artworkId', async (req, res) => {
    const artworkId = req.params.artworkId;
    const userId = req.user ? req.user.id : null;

    const artwork = await getById(artworkId);

    if(!artwork) {
        return res.status(404).render('404', { error: 'Artwork not found' });
    }

    const isOwner = artwork.authorId === userId;
    const hasLiked = artwork.likedBy.some(x => x.id === userId);
    const likesCount = artwork.likedBy.length;
    const people_liked = await getUserWhoLikedArtwork(artworkId);

    const authorName = artwork.author.username;;
    console.log("-----------------");
    //console.log(artwork.authorId + " === " + userId);
    console.log(authorName);

    res.render('artwork/details', { artwork, isOwner, hasLiked, likesCount, people_liked, authorName });
});

artworkController.get('/:artworkId/like', isAuthenticated, async (req, res) => {
    const artworkId = req.params.artworkId;
    const userId = req.user.id;

    try {
        const artwork = await getById(artworkId);
        if (!artwork) {
            return res.status(404).render('404', { error: 'Artwork not found' });
        }
        if (artwork.authorId === userId) {
            return res.status(403).render('404', { error: 'You cannot like your own artwork' });
        }

        await like(artworkId, userId);

        res.redirect(`/artwork/${artworkId}`);
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        return res.status(400).render('404', { error: errorMessage });
    }
    
});

artworkController.get('/:artworkId/delete', isAuthenticated, async (req, res) => {
    const artworkId = req.params.artworkId;
    const userId = req.user.id;

    const artwork = await getById(artworkId);

    if (!artwork) {
        return res.status(404).render('404', { error: 'Artwork not found' });
    }

    // zapomni - tuk e authorId, a ne userId
    const isOwner = artwork.authorId === userId;

    if (!isOwner) {
        return res.status(403).render('404', { error: 'You are not authorized to delete this artwork' });
    }

    await remove(artworkId, userId);

    res.redirect('/');
});

artworkController.get('/:artworkId/edit', isAuthenticated, async (req, res) => {
    const artworkId = req.params.artworkId;
    const userId = req.user.id;

    const artwork = await getById(artworkId);

    if (!artwork) {
        return res.status(404).render('404', { error: 'Artwork not found' });
    }

    // zapomni - tuk e authorId, a ne userId
    const isOwner = artwork.authorId === userId;

    if (!isOwner) {
        return res.status(403).render('404', { error: 'You are not authorized to edit this artwork' });
    }

    res.render('artwork/edit', { artwork, isOwner, certificateOptions: getCertificateOptions(artwork) });
});

artworkController.post('/:artworkId/edit', isAuthenticated, async (req, res) => {
    const artworkId = req.params.artworkId;
    const userId = req.user.id;

    const artwork = await getById(artworkId);

    if (!artwork) {
        return res.status(404).render('404', { error: 'Artwork not found' });
    }

    const isOwner = artwork.authorId === userId;

    if (!isOwner) {
        return res.status(403).render('404', { error: 'You are not authorized to edit this artwork' });
    }

    try {
        const artworkData = await createArtworkSchema.parseAsync(req.body);
        await update(artworkId, artworkData, userId);

        res.redirect(`/artwork/${artworkId}`);
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        return res.status(400).render('artwork/edit', { error: errorMessage, artwork: req.body, certificateOptions: getCertificateOptions(req.body) });
    }    
});

export default artworkController;