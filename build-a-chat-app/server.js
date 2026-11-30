import http from 'http';
import fs from 'fs';
import path from 'path';
import { WebSocket, WebSocketServer } from 'ws';

const PORT = 3001;

const server = http.createServer((req, res) => {
    fs.readFile('./public/index.html', (err, data) => {
        res.writeHead(200, {"Content-type": "text/html"});
        res.end(data);
    });
});

const wss = new WebSocketServer({server});

function broadcast(msg) {
    const data = JSON.stringify(msg);
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            return client.send(data);
        };
    });
}

wss.on('connection', (socket, req) => {
    const username = new URL(req.url, "http://localhost").searchParams.get(
        "username",
    );
    broadcast({ "type": "system", "text": `${username} joined` });

    socket.on('message', (raw) => {
        const { username, text } = JSON.parse(raw.toString());
        broadcast({ type: 'chat', username, text });
    });

    socket.on('close', () => {
        broadcast({ type: 'system', text: `${username} left` });
    });
});

server.listen(PORT, () => {
    console.log('chat server running on http://localhost:3001');
});