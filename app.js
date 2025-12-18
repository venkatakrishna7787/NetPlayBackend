import { createServer } from 'http';


const server = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
});


server.listen(process.env.PORT, process.env.LOCAL_HOST, () => {
    console.log('Environment Variables:', process.env.NODE_ENV);
    console.log(`Server running at http://${process.env.LOCAL_HOST}:${process.env.PORT}/`);
}); 