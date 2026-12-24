import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, game: 'Cursed Battle' }));

const rooms = new Map();
function makeCode() { return Math.random().toString(36).slice(2, 6).toUpperCase(); }
io.on('connection', socket => {
  socket.on('room:create', (reply = () => {}) => {
    let code = makeCode(); while (rooms.has(code)) code = makeCode();
    rooms.set(code, { players: [socket.id], state: null });
    socket.join(code); socket.data.room = code; socket.data.slot = 0;
    reply({ ok: true, code, slot: 0 });
  });
  socket.on('room:join', ({ code }, reply = () => {}) => {
    code = String(code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return reply({ ok: false, error: 'Sala não encontrada.' });
    if (room.players.length >= 2) return reply({ ok: false, error: 'Sala cheia.' });
    const slot = room.players.length; room.players.push(socket.id);
    socket.join(code); socket.data.room = code; socket.data.slot = slot;
    reply({ ok: true, code, slot });
    io.to(code).emit('room:ready', { players: room.players.length });
  });
  socket.on('game:state', payload => {
    const code = socket.data.room; if (!code || !rooms.has(code)) return;
    socket.to(code).emit('game:state', { ...payload, slot: socket.data.slot });
  });
  socket.on('game:action', payload => {
    const code = socket.data.room; if (!code || !rooms.has(code)) return;
    socket.to(code).emit('game:action', { ...payload, slot: socket.data.slot });
  });
  socket.on('disconnect', () => {
    const code = socket.data.room; if (!code || !rooms.has(code)) return;
    const room = rooms.get(code); room.players = room.players.filter(id => id !== socket.id);
    if (!room.players.length) rooms.delete(code); else io.to(code).emit('room:opponent-left');
  });
});
const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => console.log(`Cursed Battle rodando em http://localhost:${PORT}`));
