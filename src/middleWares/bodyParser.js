

export const jsonBodyParser = (req, res, next) => {

    if (
        req.method === REQ_METHODS.GET ||
        !req.headers['content-type']?.includes('application/json')
    ) {
        return next();
    }
    let body = '';
    req.on('data', (chunk) => {
        body += chunk.toString();
    })

    req.on('end', () => {
        if (!body) {
            req.body = {};
            return next();
        }
        try {
            req.body = JSON.parse(body);
            return next();
        } catch (err) {
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('Bad Request: Invalid JSON\n');
            return;
        }

    })
}