import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');

const port = Number(process.env.PORT || 4173);
const host = '127.0.0.1';

const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    let f;

    try {
        f = path.resolve(
            root,
            '.' + decodeURIComponent(req.url.split('?')[0])
        );
    } catch {
        res.writeHead(400);
        return res.end('Bad Request');
    }

    if (!f.startsWith(root + path.sep) && f !== root) {
        res.writeHead(403);
        return res.end('Forbidden');
    }

    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
        f = path.join(f, 'index.html');
    }

    if (!fs.existsSync(f)) {
        res.writeHead(404);
        return res.end('Page not found');
    }

    res.writeHead(200, {
        'Content-Type':
            mime[path.extname(f)] || 'application/octet-stream'
    });

    fs.createReadStream(f).pipe(res);
});

server.listen(port, host, () => {
    console.log('\n----------------------------------------');
    console.log('SARVODAY DEGREE COLLEGE');
    console.log('Server started successfully!');
    console.log(`Local: http://${host}:${port}`);
    console.log('Press Ctrl + C to stop the server');
    console.log('----------------------------------------\n');
});