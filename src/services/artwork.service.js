import { prisma } from '../prisma.js';

export async function create(artworkDate, userId) {
    const result = await prisma.artwork.create({
        data: {
            ...artworkDate,
            authorId: userId,
        },
    });

    console.log("result", result);

    return result;
}

export async function getAll() {
    const artworks = await prisma.artwork.findMany();

    
    
    return artworks;
}

export async function getAllSearches(filter = {}) {

    let artworks = await prisma.artwork.findMany({
        where: {
            title: filter.title ? { contains: filter.title, mode: 'insensitive' } : undefined
        }
    });

     return artworks;
}

export async function getLatest() {
    const artworks = await prisma.artwork.findMany({
        orderBy: {
            createdAt: 'desc',
        },
        take: 3,
    });

    return artworks;
}

export async function getById(artworkId) {
    const result = await prisma.artwork.findUnique({
        where: {
            id: artworkId
        },
        include: {
            author: true,
            likedBy: true,
        },
    });

    return result;
}

export async function like(artworkId, userId) {
    // MNOGO VAJNO!
    const artwork = await prisma.artwork.update({
        where: {
            id: artworkId,
        },
        data: {
            likedBy: {
                connect: { id: userId },
            },
        },
    });

    if (!artwork) {
        throw new Error('Artwork not found');
    }
}

export function remove(artworkId, userId) {
    // zapomni authorId, a ne userId
    return prisma.artwork.delete({
        where: {
            id: artworkId,
            authorId: userId,
        },
    });
}

export function update(artworkId, artworkData, userId) {
    // zapomni authorId, a ne userId
    return prisma.artwork.update({
        where: {
            id: artworkId,
            authorId: userId,
        },
        data: {
            ...artworkData,
        },
    });
}

export async function getUserWhoLikedArtwork(artworkId) {
    const liked_people = await prisma.artwork.findUnique({
        where: {
            id: artworkId,
        },
        include: {
            // author: true,
            likedBy: true,
        },
    });
    return liked_people.likedBy;
}

////////////// REST

export async function getTopArtworks() {
    const artworks = await prisma.artwork.findMany({
        include: {
            author: {
                select: {
                    username: true,
                },
            },
            _count: {
                select: {
                    likedBy: true,
                },
            },
        },
        orderBy: {
            createdAt: 'desc',
        },
    });

    return artworks.map(artwork => ({
        id: artwork.id,
        title: artwork.title,
        technique: artwork.technique,
        imageUrl: artwork.imageUrl,
        certificate: artwork.certificate,
        description: artwork.description,
        author: {
            username: artwork.author.username,
        },
        likesCount: artwork._count.likedBy,
        createdAt: artwork.createdAt,
    }));
}