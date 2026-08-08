// //import { PrismaClient } from '@prisma/client';
// import { PrismaClient } from '../generated/prisma/client.ts';
// import bcrypt from 'bcrypt';

// const prisma = new PrismaClient();

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.ts';
import 'dotenv/config';
import bcrypt from 'bcrypt';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
    adapter,
});


async function main() {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await prisma.artwork.deleteMany();
    await prisma.user.deleteMany();

    // Hash password for all users
    const hashedPassword = await bcrypt.hash('123456', 10);

    // Create users
    const pavel = await prisma.user.create({
        data: {
            email: 'pavel@abv.bg',
            username: 'pavel',
            password: hashedPassword,
        },
    });

    const mitko = await prisma.user.create({
        data: {
            email: 'mitko@abv.bg',
            username: 'mitko',
            password: hashedPassword,
        },
    });

    // Create artworks
    const artwork1 = await prisma.artwork.create({
        data: {
            title: 'Golden Sunset',
            technique: 'Oil on Canvas',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAo30MrFTpFVgeQHE4tpAeU_YBdRuxdZDiPjsIvvSPkg&s=10',
            certificate: 'Yes',
            description: 'A warm sunset over the sea painted with vibrant colors.',
            authorId: pavel.id,
        },
    });

    const artwork2 = await prisma.artwork.create({
        data: {
            title: 'Mountain Peaks',
            technique: 'Watercolor',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuOzmJoVUdDXsju1U508HKYsazZwKirQJqF46Ai7K-Pg&s=10',
            certificate: 'No',
            description: 'A peaceful watercolor painting of snowy mountain peaks.',
            authorId: pavel.id,
        },
    });

    const artwork3 = await prisma.artwork.create({
        data: {
            title: 'City Lights',
            technique: 'Digital Art',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM8EBTCUsw6vohHu_4b1F37Ep1sCSypOryxeBOjAgsgk-QBKXAj_47YfY&s=10',
            certificate: 'Yes',
            description: 'A futuristic city illuminated by colorful neon lights.',
            authorId: mitko.id,
        },
    });

    const artwork4 = await prisma.artwork.create({
        data: {
            title: 'Forest Path',
            technique: 'Acrylic',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB1G_vPWp4qPv3oLvlqzpYUqEKU9jKYX6Gyx06GhnjvMuGUeFB5chcaH4&s=10',
            certificate: 'Yes',
            description: 'A quiet forest trail surrounded by tall green trees.',
            authorId: mitko.id,
        },
    });

    const artwork5 = await prisma.artwork.create({
        data: {
            title: 'Blue Horizon',
            technique: 'Oil on Canvas',
            imageUrl: 'https://images.saatchiart.com/saatchi/1133179/art/5961297/5031091-WROFXDRG-7.jpg',
            certificate: 'No',
            description: 'An abstract interpretation of the ocean meeting the sky.',
            authorId: pavel.id,
        },
    });

    // Add likes
    await prisma.artwork.update({
        where: { id: artwork1.id },
        data: {
            likedBy: {
                connect: [{ id: mitko.id }],
            },
        },
    });

    await prisma.artwork.update({
        where: { id: artwork2.id },
        data: {
            likedBy: {
                connect: [{ id: mitko.id }],
            },
        },
    });

    await prisma.artwork.update({
        where: { id: artwork3.id },
        data: {
            likedBy: {
                connect: [{ id: pavel.id }],
            },
        },
    });

    await prisma.artwork.update({
        where: { id: artwork4.id },
        data: {
            likedBy: {
                connect: [{ id: pavel.id }],
            },
        },
    });

    console.log('✅ Database seeded successfully!');
}

main()
    .catch((error) => {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });