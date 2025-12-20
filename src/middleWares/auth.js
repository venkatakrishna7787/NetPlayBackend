import { REQ_METHODS } from "../constant.js";

export const auth = (req, res, next) => {
    if(req.method === REQ_METHODS.GET){
        return next();
    }
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        res.writeHead(401, { 'Content-Type': 'text/plain' });
        res.end('Unauthorized: No Authorization Header\n');
        return;
    }
    const token = authHeader.split(' ')[1];
    // Token Validation come here 
    next();
}