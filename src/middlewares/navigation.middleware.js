export function currentPageMiddleware(req, res, next) {
    const pages = {
        '/': 'home',
        '/artwork/create': 'create',
        '/artwork/catalog': 'catalog',
        '/artwork/search': 'search',
        '/auth/login': 'login',
        '/auth/register': 'register',
    };

    res.locals.currentPage = pages[req.path] || '';

    next();
}