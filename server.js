// Orbit Meet - signaling server
const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/m/:code', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/health', (req, res) => res.json({ ok: true }));

const rooms = new Map(); // code -> Map(socketId -> {name, audio, video, sharing, hand})
const clean = (s, n) => String(s || '').replace(/[<>]/g, '').trim().slice(0, n);

io.on('connection', (socket) => {
  let room = null;

  socket.on('join', ({ code, name, audio, video }, ack) => {
    code = clean(code, 32).toLowerCase();
    if (!/^[a-z0-9-]{3,32}$/.test(code)) return ack && ack({ error: 'Invalid meeting code' });
    room = code;
    if (!rooms.has(room)) rooms.set(room, new Map());
    const members = rooms.get(room);
    if (members.size >= 12) return ack && ack({ error: 'This meeting is full (12 people max)' });
    const me = { name: clean(name, 40) || 'Guest', audio: !!audio, video: !!video, sharing: false, hand: false };
    const peers = [...members.entries()].map(([id, p]) => ({ id, ...p }));
    members.set(socket.id, me);
    socket.join(room);
    socket.to(room).emit('peer-joined', { id: socket.id, ...me });
    ack && ack({ id: socket.id, peers });
  });

  socket.on('signal', ({ to, data }) => {
    if (room && rooms.get(room)?.has(to)) io.to(to).emit('signal', { from: socket.id, data });
  });

  socket.on('state', (s) => {
    const me = room && rooms.get(room)?.get(socket.id);
    if (!me) return;
    for (const k of ['audio', 'video', 'sharing', 'hand']) if (k in s) me[k] = !!s[k];
    if ('name' in s) me.name = clean(s.name, 40) || me.name;
    socket.to(room).emit('peer-state', { id: socket.id, ...me });
  });

  socket.on('chat', (text) => {
    const me = room && rooms.get(room)?.get(socket.id);
    text = clean(text, 1000);
    if (!me || !text) return;
    io.to(room).emit('chat', { from: socket.id, name: me.name, text, ts: Date.now() });
  });

  socket.on('reaction', (emoji) => {
    if (!room || !['👍', '👏', '❤️', '😂', '🎉', '😮'].includes(emoji)) return;
    io.to(room).emit('reaction', { from: socket.id, emoji });
  });

  socket.on('disconnect', () => {
    const members = room && rooms.get(room);
    if (!members) return;
    members.delete(socket.id);
    socket.to(room).emit('peer-left', { id: socket.id });
    if (!members.size) rooms.delete(room);
  });
});

server.listen(PORT, () => console.log(`Orbit Meet running at http://localhost:${PORT}`));
