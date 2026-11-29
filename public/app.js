/* Orbit Meet - client */
(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };

const I = {
  mic: '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>',
  micOff: '<svg viewBox="0 0 24 24"><path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5a3 3 0 0 0-6 0v.18l5.98 5.99zM4.27 3 3 4.27l6.01 6.01V11a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.66 1.66A5.5 5.5 0 0 1 12 16.1 5.3 5.3 0 0 1 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28a7.1 7.1 0 0 0 2.54-.9L19.73 21 21 19.73 4.27 3z"/></svg>',
  cam: '<svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>',
  camOff: '<svg viewBox="0 0 24 24"><path d="M21 6.5l-4 4V7a1 1 0 0 0-1-1H9.82L21 17.18V6.5zM3.27 2 2 3.27 4.73 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12c.21 0 .39-.08.54-.18L19.73 21 21 19.73 3.27 2z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M20 18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2H0v2h24v-2h-4zM4 16V6h16v10H4zm9-6.87V7l-4 3.73L13 14.5v-2.19c2.78 0 4.61.85 6 2.69-.56-2.63-2.11-5.25-6-5.87z"/></svg>',
  smile: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm3.5-9A1.5 1.5 0 1 0 15.5 8a1.5 1.5 0 0 0 0 3zm-7 0A1.5 1.5 0 1 0 8.5 8a1.5 1.5 0 0 0 0 3zm3.5 6.5a5.5 5.5 0 0 0 5.11-3.5H6.89A5.5 5.5 0 0 0 12 17.5z"/></svg>',
  hand: '<svg viewBox="0 0 24 24"><path d="M21 7a1.5 1.5 0 0 0-3 0v5h-1V4a1.5 1.5 0 0 0-3 0v8h-1V2.5a1.5 1.5 0 0 0-3 0V12H9V5a1.5 1.5 0 0 0-3 0v10.3l-2.4-2.1a1.5 1.5 0 0 0-2.1 2.1l4.6 5.4A5 5 0 0 0 9.9 23H15a6 6 0 0 0 6-6V7z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85a1 1 0 0 1-1.41-.01L.29 13.08a1 1 0 0 1 0-1.41C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67a1 1 0 0 1 0 1.41l-2.48 2.48a1 1 0 0 1-1.41.01 11.3 11.3 0 0 0-2.67-1.85 1 1 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>',
  people: '<svg viewBox="0 0 24 24"><path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05A4.2 4.2 0 0 1 17 16.5V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/></svg>',
};
const REACTIONS = ['👍', '👏', '❤️', '😂', '🎉', '😮'];

// ---------- state ----------
let code = null, myId = null, socket = null, localStream = new MediaStream(), screenTrack = null;
let micOn = true, camOn = true, hand = false, myName = localStorage.getItem('orbit-name') || '';
let startedAt = 0, timerInt = null, unread = 0, focusId = null;
const peers = new Map(); // id -> {name,audio,video,sharing,hand,pc,stream,tile,queue}
let audioCtx = null; const meters = new Map(); // id -> {analyser,data}

// ---------- helpers ----------
const toast = (t) => { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('#toasts').append(el); setTimeout(() => el.remove(), 3500); };
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
const colorFor = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 55% 45%)`; };
const initials = (n) => (n || '?').trim().split(/\s+/).map((w) => [...w][0]).slice(0, 2).join('') || '?';
const fmtTime = (ms) => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
const nowClock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const newCode = () => { const a = 'abcdefghijkmnopqrstuvwxyz'; const p = (n) => Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join(''); return `${p(3)}-${p(4)}-${p(3)}`; };
const linkFor = (c) => `${location.origin}/m/${c}`;
const copyLink = async () => { try { await navigator.clipboard.writeText(linkFor(code)); toast('Invite link copied'); } catch { prompt('Copy this link:', linkFor(code)); } };
const show = (id) => { document.querySelectorAll('.view').forEach((v) => v.classList.toggle('hidden', v.id !== id)); };
const camTrack = () => localStream.getVideoTracks()[0] || null;
const micTrack = () => localStream.getAudioTracks()[0] || null;

setInterval(() => { $('#homeClock').textContent = nowClock() + ' · ' + new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }); $('#clock2').textContent = nowClock(); }, 1000);

// ---------- routing ----------
function route() {
  const m = location.pathname.match(/^\/m\/([a-z0-9-]{3,32})$/i);
  if (m) openLobby(m[1].toLowerCase()); else show('home');
}
window.addEventListener('popstate', () => { if (!myId) route(); });

$('#newMeetingBtn').onclick = () => { const c = newCode(); history.pushState({}, '', '/m/' + c); openLobby(c); };
$('#joinForm').onsubmit = (e) => {
  e.preventDefault();
  let v = $('#joinCode').value.trim().toLowerCase();
  const m = v.match(/\/m\/([a-z0-9-]+)/); if (m) v = m[1];
  v = v.replace(/\s+/g, '');
  if (!/^[a-z0-9-]{3,32}$/.test(v)) return toast('Please enter a valid meeting code');
  history.pushState({}, '', '/m/' + v); openLobby(v);
};

// ---------- media ----------
async function getMedia() {
  const v = { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } };
  const a = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  for (const c of [{ video: v, audio: a }, { audio: a }, { video: v }]) {
    try { return await navigator.mediaDevices.getUserMedia(c); } catch (e) { /* try next */ }
  }
  return new MediaStream();
}

async function openLobby(c) {
  code = c; show('lobby');
  $('#lobbyCode').textContent = c;
  $('#nameInput').value = myName;
  $('#lobbyNote').textContent = '';
  if (!navigator.mediaDevices?.getUserMedia) { $('#lobbyNote').textContent = 'Your browser blocks camera access on this address. Open the app via https or localhost.'; }
  else {
    stopLocal();
    localStream = await getMedia();
    if (!camTrack() && !micTrack()) $('#lobbyNote').textContent = 'No camera or microphone found (or permission denied). You can still join and use chat.';
    else if (!camTrack()) $('#lobbyNote').textContent = 'No camera found. You will join with audio only.';
  }
  micOn = !!micTrack(); camOn = !!camTrack();
  $('#previewVideo').srcObject = localStream;
  attachMeter('preview', localStream);
  renderLobby();
  $('#nameInput').focus();
}
function renderLobby() {
  $('#pvMic').innerHTML = micOn ? I.mic : I.micOff; $('#pvMic').classList.toggle('off', !micOn);
  $('#pvCam').innerHTML = camOn ? I.cam : I.camOff; $('#pvCam').classList.toggle('off', !camOn);
  $('#previewOff').classList.toggle('hidden', camOn);
  const n = $('#nameInput').value || '?';
  $('#previewAvatar').textContent = initials(n); $('#previewAvatar').style.background = colorFor(n);
}
$('#nameInput').oninput = renderLobby;
$('#pvMic').onclick = async () => { await toggleMic(); renderLobby(); };
$('#pvCam').onclick = async () => { await toggleCam(); $('#previewVideo').srcObject = localStream; renderLobby(); };
$('#copyLobbyLink').onclick = copyLink;
$('#nameInput').onkeydown = (e) => { if (e.key === 'Enter') joinMeeting(); };
$('#joinNowBtn').onclick = () => joinMeeting();

function stopLocal() { localStream.getTracks().forEach((t) => t.stop()); if (screenTrack) screenTrack.stop(); screenTrack = null; }

async function toggleMic() {
  if (!micTrack()) {
    try { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); localStream.addTrack(s.getAudioTracks()[0]); attachMeter('self', localStream); attachMeter('preview', localStream); }
    catch { return toast('Microphone is not available'); }
    micOn = true;
  } else { micOn = !micOn; micTrack().enabled = micOn; }
  replaceOutgoing('audio', micTrack());
  sendState();
}
async function toggleCam() {
  if (camOn) {
    camOn = false;
    const t = camTrack(); if (t) { t.stop(); localStream.removeTrack(t); }
    if (!screenTrack) replaceOutgoing('video', null);
  } else {
    try { const s = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); localStream.addTrack(s.getVideoTracks()[0]); }
    catch { return toast('Camera is not available'); }
    camOn = true;
    if (!screenTrack) replaceOutgoing('video', camTrack());
  }
  sendState();
}
function replaceOutgoing(kind, track) {
  for (const p of peers.values()) {
    const tr = p.pc?.getTransceivers().find((t) => t.receiver.track?.kind === kind);
    if (tr) tr.sender.replaceTrack(track).catch(() => {});
  }
}

// ---------- audio level meters ----------
function attachMeter(id, stream) {
  const t = stream.getAudioTracks()[0]; if (!t) { meters.delete(id); return; }
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const src = audioCtx.createMediaStreamSource(new MediaStream([t]));
    const analyser = audioCtx.createAnalyser(); analyser.fftSize = 512;
    src.connect(analyser);
    meters.set(id, { analyser, data: new Uint8Array(analyser.fftSize) });
  } catch { /* ignore */ }
}
function level(id) {
  const m = meters.get(id); if (!m) return 0;
  m.analyser.getByteTimeDomainData(m.data);
  let sum = 0; for (const v of m.data) { const x = (v - 128) / 128; sum += x * x; }
  return Math.sqrt(sum / m.data.length);
}
setInterval(() => {
  if (!$('#lobby').classList.contains('hidden')) { $('#pvMeter').style.height = (micOn ? Math.min(100, level('preview') * 400) : 0) + '%'; return; }
  if (!myId) return;
  const selfTile = $('#tile-self'); if (selfTile) selfTile.classList.toggle('speaking', micOn && level('self') > 0.04);
  for (const [id, p] of peers) p.tile?.classList.toggle('speaking', p.audio && level(id) > 0.04);
}, 150);

// ---------- meeting ----------
async function joinMeeting() {
  myName = $('#nameInput').value.trim() || 'Guest';
  localStorage.setItem('orbit-name', myName);
  $('#joinNowBtn').disabled = true;
  socket = io();
  socket.on('connect_error', () => toast('Cannot reach the server. Retrying…'));
  socket.emit('join', { code, name: myName, audio: micOn, video: camOn }, (res) => {
    $('#joinNowBtn').disabled = false;
    if (res.error) { toast(res.error); socket.disconnect(); socket = null; return; }
    myId = res.id;
    enterRoom();
    for (const p of res.peers) { addPeer(p); callPeer(p.id); }
    updatePeople();
  });
  socket.on('peer-joined', (p) => { addPeer(p); updatePeople(); toast(`${p.name} joined`); });
  socket.on('peer-left', ({ id }) => { const p = peers.get(id); if (p) toast(`${p.name} left`); removePeer(id); updatePeople(); });
  socket.on('peer-state', (s) => {
    const p = peers.get(s.id); if (!p) return;
    if (s.hand && !p.hand) toast(`${s.name} raised a hand ✋`);
    Object.assign(p, { name: s.name, audio: s.audio, video: s.video, sharing: s.sharing, hand: s.hand });
    renderTile(s.id); updatePeople();
  });
  socket.on('signal', ({ from, data }) => handleSignal(from, data));
  socket.on('chat', addChat);
  socket.on('reaction', ({ from, emoji }) => floatReaction(emoji, from === myId ? 'You' : peers.get(from)?.name || ''));
  socket.on('disconnect', (r) => { if (myId && r !== 'io client disconnect') toast('Connection lost. Trying to reconnect…'); });
}

function enterRoom() {
  show('meeting');
  $('#meetCode').textContent = code;
  startedAt = Date.now(); clearInterval(timerInt);
  timerInt = setInterval(() => { $('#meetTimer').textContent = fmtTime(Date.now() - startedAt); }, 1000);
  $('#chatList').innerHTML = '<p class="muted small center">Messages are visible to everyone in the call and are not saved.</p>';
  unread = 0; updateBadge(); hand = false; focusId = null;
  $('#grid').innerHTML = '';
  const tile = makeTile('self'); $('#grid').append(tile);
  attachMeter('self', localStream);
  renderSelf(); renderControls(); layout();
}

function makeTile(id) {
  const t = document.createElement('div');
  t.className = 'tile' + (id === 'self' ? ' self' : ''); t.id = 'tile-' + id;
  t.innerHTML = `<video autoplay playsinline ${id === 'self' ? 'muted' : ''}></video>
    <div class="off"><div class="avatar"></div></div>
    <div class="hand hidden">✋</div>
    <button class="pin" title="Focus">⤢ Focus</button>
    <div class="label"><span class="mi"></span><span class="nm"></span></div>`;
  t.querySelector('.pin').onclick = () => { focusId = focusId === id ? null : id; layout(); };
  t.ondblclick = () => { focusId = focusId === id ? null : id; layout(); };
  return t;
}
function paintTile(t, { name, audio, video, sharing, hand: h, stream, self }) {
  const v = t.querySelector('video');
  const key = stream.getTracks().map((x) => x.id).join();
  if (v.srcObject !== stream || v._key !== key) { v.srcObject = stream; v._key = key; v.play().catch(() => {}); }
  v.classList.toggle('mirror', !!self && !sharing);
  t.classList.toggle('screen', !!sharing);
  t.querySelector('.off').classList.toggle('hidden', !!(video || sharing));
  const av = t.querySelector('.avatar'); av.textContent = initials(name); av.style.background = colorFor(name);
  t.querySelector('.nm').textContent = (self ? name + ' (You)' : name) + (sharing ? ' · presenting' : '');
  t.querySelector('.mi').innerHTML = audio ? '' : I.micOff.replace('<svg', '<svg class="muted-ic"');
  t.querySelector('.hand').classList.toggle('hidden', !h);
}
function renderSelf() {
  const t = $('#tile-self'); if (!t) return;
  if (!screenTrack) t._screen = null;
  else if (!t._screen || t._screen.getTracks()[0] !== screenTrack) t._screen = new MediaStream([screenTrack]);
  paintTile(t, { name: myName, audio: micOn, video: camOn, sharing: !!screenTrack, hand, stream: t._screen || localStream, self: true });
}
function renderTile(id) { const p = peers.get(id); if (p?.tile) paintTile(p.tile, p); }

function renderControls() {
  const set = (el, on, icOn, icOff) => { el.innerHTML = on ? icOn : icOff; el.classList.toggle('off', !on); };
  set($('#micBtn'), micOn, I.mic, I.micOff);
  set($('#camBtn'), camOn, I.cam, I.camOff);
  $('#shareBtn').innerHTML = I.share; $('#shareBtn').classList.toggle('on', !!screenTrack);
  $('#shareBtn').title = screenTrack ? 'Stop presenting' : 'Share screen';
  $('#handBtn').innerHTML = I.hand; $('#handBtn').classList.toggle('on', hand);
  $('#reactBtn').innerHTML = I.smile;
  $('#leaveBtn').innerHTML = I.phone;
  $('#peopleBtn').innerHTML = I.people;
  $('#chatBtn').innerHTML = I.chat + $('#chatBtn').querySelector('.badge').outerHTML;
  $('#reactMenu').innerHTML = REACTIONS.map((e) => `<button>${e}</button>`).join('');
}

function layout() {
  const grid = $('#grid'); const tiles = [...grid.children];
  grid.classList.toggle('has-focus', !!focusId && tiles.some((t) => t.id === 'tile-' + focusId));
  tiles.forEach((t) => t.classList.toggle('focus', t.id === 'tile-' + focusId));
  const n = grid.classList.contains('has-focus') ? 1 : tiles.length;
  const W = grid.clientWidth, H = grid.clientHeight, gap = 10;
  let best = { cols: 1, w: 0 };
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    let w = (W - gap * (cols - 1)) / cols; let h = w * 9 / 16;
    if (h * rows + gap * (rows - 1) > H) { h = (H - gap * (rows - 1)) / rows; w = h * 16 / 9; }
    if (w > best.w) best = { cols, w };
  }
  grid.style.gridTemplateColumns = `repeat(${best.cols}, ${Math.floor(best.w)}px)`;
  $('#peopleCount').textContent = peers.size + 1;
}
window.addEventListener('resize', () => { if (myId) layout(); });

// ---------- peers / WebRTC ----------
function addPeer(p) {
  if (peers.has(p.id)) return;
  const peer = { ...p, pc: null, stream: new MediaStream(), queue: Promise.resolve(), tile: makeTile(p.id) };
  peers.set(p.id, peer);
  $('#grid').append(peer.tile);
  renderTile(p.id); layout();
}
function removePeer(id) {
  const p = peers.get(id); if (!p) return;
  p.pc?.close(); p.tile.remove(); peers.delete(id); meters.delete(id);
  if (focusId === id) focusId = null;
  layout();
}
function createPc(id) {
  const p = peers.get(id);
  const pc = new RTCPeerConnection(ICE);
  p.pc = pc;
  pc.onicecandidate = (e) => { if (e.candidate) socket.emit('signal', { to: id, data: { candidate: e.candidate } }); };
  pc.ontrack = (e) => {
    p.stream.getTracks().filter((t) => t.kind === e.track.kind).forEach((t) => p.stream.removeTrack(t));
    p.stream.addTrack(e.track);
    if (e.track.kind === 'audio') attachMeter(id, p.stream);
    const v = p.tile.querySelector('video'); v.srcObject = p.stream; v.play().catch(() => {});
  };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') toast(`Connection to ${p.name} failed (network may block it)`); };
  return pc;
}
function outgoing(kind) { return kind === 'audio' ? micTrack() : (screenTrack || (camOn ? camTrack() : null)); }

async function callPeer(id) {
  const p = peers.get(id); const pc = createPc(id);
  for (const kind of ['audio', 'video']) pc.addTransceiver(outgoing(kind) || kind, { direction: 'sendrecv' });
  p.queue = p.queue.then(async () => {
    await pc.setLocalDescription(await pc.createOffer());
    socket.emit('signal', { to: id, data: { sdp: pc.localDescription } });
  });
}
function handleSignal(from, data) {
  const p = peers.get(from); if (!p) return;
  p.queue = p.queue.then(async () => {
    if (data.sdp?.type === 'offer') {
      const pc = p.pc || createPc(from);
      await pc.setRemoteDescription(data.sdp);
      for (const tr of pc.getTransceivers()) {
        tr.direction = 'sendrecv';
        await tr.sender.replaceTrack(outgoing(tr.receiver.track.kind));
      }
      await pc.setLocalDescription(await pc.createAnswer());
      socket.emit('signal', { to: from, data: { sdp: pc.localDescription } });
    } else if (data.sdp?.type === 'answer') {
      await p.pc.setRemoteDescription(data.sdp);
    } else if (data.candidate && p.pc) {
      await p.pc.addIceCandidate(data.candidate).catch(() => {});
    }
  }).catch((e) => console.warn('signal error', e));
}

function sendState() {
  if (socket && myId) socket.emit('state', { audio: micOn, video: camOn, sharing: !!screenTrack, hand });
  if (myId) { renderSelf(); renderControls(); updatePeople(); }
}

// ---------- controls ----------
$('#micBtn').onclick = toggleMic;
$('#camBtn').onclick = toggleCam;
$('#shareBtn').onclick = async () => {
  if (screenTrack) return stopShare();
  if (!navigator.mediaDevices.getDisplayMedia) return toast('Screen sharing is not supported on this device');
  if ([...peers.values()].some((p) => p.sharing)) toast('Someone else is presenting. You will both be shown.');
  try {
    const s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 15 }, audio: false });
    screenTrack = s.getVideoTracks()[0];
    screenTrack.contentHint = 'detail';
    screenTrack.onended = stopShare;
    replaceOutgoing('video', screenTrack);
    sendState(); toast('You are presenting');
  } catch { /* cancelled */ }
};
function stopShare() {
  if (!screenTrack) return;
  screenTrack.onended = null; screenTrack.stop(); screenTrack = null;
  replaceOutgoing('video', camOn ? camTrack() : null);
  sendState();
}
$('#handBtn').onclick = () => { hand = !hand; sendState(); };
$('#reactBtn').onclick = (e) => { e.stopPropagation(); $('#reactMenu').classList.toggle('hidden'); };
$('#reactMenu').onclick = (e) => { if (e.target.tagName === 'BUTTON') { socket.emit('reaction', e.target.textContent); $('#reactMenu').classList.add('hidden'); } };
document.addEventListener('click', () => $('#reactMenu').classList.add('hidden'));
function floatReaction(emoji, who) {
  const el = document.createElement('div'); el.className = 'floater';
  el.style.left = (10 + Math.random() * 70) + '%';
  el.innerHTML = `${emoji}<small>${esc(who)}</small>`;
  $('#reactions').append(el); setTimeout(() => el.remove(), 3000);
}

function openPanel(tab) {
  const panel = $('#panel');
  const same = !panel.classList.contains('hidden') && document.querySelector('.tab.active').dataset.tab === tab;
  if (same) { panel.classList.add('hidden'); }
  else {
    panel.classList.remove('hidden');
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
    $('#tab-chat').classList.toggle('hidden', tab !== 'chat'); $('#tab-people').classList.toggle('hidden', tab !== 'people');
    if (tab === 'chat') { unread = 0; updateBadge(); $('#chatInput').focus(); }
  }
  $('#chatBtn').classList.toggle('on', !panel.classList.contains('hidden') && tab === 'chat' && !same);
  $('#peopleBtn').classList.toggle('on', !panel.classList.contains('hidden') && tab === 'people' && !same);
  setTimeout(layout, 0);
}
$('#chatBtn').onclick = () => openPanel('chat');
$('#peopleBtn').onclick = () => openPanel('people');
document.querySelectorAll('.tab').forEach((t) => (t.onclick = () => openPanel(t.dataset.tab)));
$('#closePanel').onclick = () => { $('#panel').classList.add('hidden'); $('#chatBtn').classList.remove('on'); $('#peopleBtn').classList.remove('on'); setTimeout(layout, 0); };
$('#copyLink2').onclick = copyLink;

$('#chatForm').onsubmit = (e) => { e.preventDefault(); const v = $('#chatInput').value.trim(); if (!v) return; socket.emit('chat', v); $('#chatInput').value = ''; };
function addChat({ from, name, text, ts }) {
  const mine = from === myId;
  const el = document.createElement('div'); el.className = 'msg' + (mine ? ' mine' : '');
  el.innerHTML = `<div class="meta"><b>${mine ? 'You' : esc(name)}</b>${new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div><div class="body" dir="auto">${linkify(text)}</div>`;
  const list = $('#chatList'); list.append(el); list.scrollTop = list.scrollHeight;
  const chatOpen = !$('#panel').classList.contains('hidden') && !$('#tab-chat').classList.contains('hidden');
  if (!mine && !chatOpen) { unread++; updateBadge(); toast(`${name}: ${text.slice(0, 60)}`); }
}
function updateBadge() { const b = $('#chatBadge'); if (!b) return; b.textContent = unread; b.classList.toggle('hidden', !unread); }

function updatePeople() {
  const all = [{ id: 'self', name: myName + ' (You)', audio: micOn, video: camOn, hand, sharing: !!screenTrack }, ...[...peers.entries()].map(([id, p]) => ({ id, ...p }))];
  $('#peopleBadge').textContent = all.length;
  $('#peopleList').innerHTML = all.map((p) => `<li><div class="avatar sm" style="background:${colorFor(p.name)}">${esc(initials(p.name))}</div>
    <span class="nm">${esc(p.name)}${p.sharing ? ' <span class="muted small">· presenting</span>' : ''}</span>
    <span class="st">${p.hand ? '✋' : ''}${p.audio ? I.mic : I.micOff.replace('<svg', '<svg class="red"')}${p.video ? I.cam : I.camOff.replace('<svg', '<svg class="red"')}</span></li>`).join('');
  if (myId) layout();
}

$('#leaveBtn').onclick = leave;
function leave() {
  for (const id of [...peers.keys()]) removePeer(id);
  socket?.disconnect(); socket = null; myId = null;
  stopLocal(); localStream = new MediaStream();
  clearInterval(timerInt);
  $('#leftDuration').textContent = fmtTime(Date.now() - startedAt);
  $('#panel').classList.add('hidden');
  show('left');
}
$('#rejoinBtn').onclick = () => openLobby(code);
$('#homeBtn').onclick = () => { history.pushState({}, '', '/'); show('home'); };
window.addEventListener('beforeunload', () => socket?.disconnect());

document.addEventListener('keydown', (e) => {
  if (!myId || !(e.ctrlKey || e.metaKey)) return;
  if (e.key === 'd') { e.preventDefault(); toggleMic(); }
  if (e.key === 'e') { e.preventDefault(); toggleCam(); }
});

route();
})();
