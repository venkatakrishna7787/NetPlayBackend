import { REQ_METHODS } from "./constant.js";


export const createRouter = () => {
    const routes = {
        [REQ_METHODS.GET]: {},
        [REQ_METHODS.POST]: {},
        [REQ_METHODS.PUT]: {},
        [REQ_METHODS.DELETE]: {},
        [REQ_METHODS.PATCH]: {}
    }

    const globalMiddleWares = [];

    const use = (middleWare) => {
        globalMiddleWares.push(middleWare);
    }

    const registerRoute = (method, path, handlers) => {
        const handler = handlers.pop();
        const middleWares = handlers;
        routes[method][path] = {
            handler,
            middleWares,
        }
    }

    const executeMiddleWares = (middleWares, req, res, done) => {
        let index = 0;

        const next = () => {
            if (index >= middleWares.length) {
                return done();
            }
            const currentMiddleWare = middleWares[index++];
            currentMiddleWare(req, res, next);
        }

        next();
    }

    const handleReq = (req, res) => {
        executeMiddleWares(globalMiddleWares, req, res, () => {
            const url = new URL(req.url, `http://${req.headers.host}`);
            const method = req.method;
            const path = url.pathname;

            const route = routes[method][path];
            if (!route || !route.handler || !routes[method]) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Route Not Found\n');
                return;
            }

            // Execute route-specific middlewares
            executeMiddleWares(route.middleWares, req, res, () => {
                route.handler(req, res);
            });
        });
    }


    return {
        get: (path, ...handlers) => registerRoute(REQ_METHODS.GET, path, handlers),
        post: (path, ...handlers) => registerRoute(REQ_METHODS.POST, path, handlers),
        put: (path, ...handlers) => registerRoute(REQ_METHODS.PUT, path, handlers),
        delete: (path, ...handlers) => registerRoute(REQ_METHODS.DELETE, path, handlers),
        patch: (path, ...handlers) => registerRoute(REQ_METHODS.PATCH, path, handlers),
        handleReq,
        use,
    }

}