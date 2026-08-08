<<<<<<< HEAD
![My Screen](./temp_images/screenshot.png)

=======
>>>>>>> 862716435a7d81bc34a5879bc555358f481e93e4
# ART SPACE PROJECT by Pavel Nedelchev

### This is a project that includes the following technologies:
- Node.js;
- Express.js;
- Handlebars;
- Prisma ORM;
- ZOD validation;
- JSONWebToken;
- Bcrypt;

## Summary
The application has a seed script that loads 5 images with implicit owner relations to 2 users.
The logged-in users can load all pages with authentications, they can do CRUD operations on their publications and can like publications that are not theirs.
The users that are NOT logged in cannot load the Create, Edit, Delete functionality.

## How to start
Download the project and open it in a code editor(like VSCode).
Run the following commands:
1. npx prisma migrate dev
2. npx prisma db seed
3. npx prisma generate
4. npm run dev - to start the server

I have left the .env.example file.
You can change the DATABASE_URL & JWT_SECRET as you wish.
