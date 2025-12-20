import { createServer } from 'http';
import { createRouter } from './src/router.js';
import { auth } from './src/middleWares/auth.js';
import { logger } from './src/middleWares/logger.js';
import { jsonBodyParser } from './src/middleWares/bodyParser.js';
 

const router = createRouter();

router.use(logger);
router.use(jsonBodyParser);



router.get('/location', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end();
});

router.post('/location',auth, (req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.write(JSON.stringify(req.body));
    return res.end();
});

router.use(auth);
const server = createServer((req, res) => {
   router.handleReq(req, res);;
});


server.listen(process.env.PORT, process.env.LOCAL_HOST, () => {
    console.log('Environment Variables:', process.env.NODE_ENV);
    console.log(`Server running at http://${process.env.LOCAL_HOST}:${process.env.PORT}/`);
}); 