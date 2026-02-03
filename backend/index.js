const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const { nanoid } = require('nanoid');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');
const adapter = new JSONFile(DB_PATH);
const db = new Low(adapter, { users: [], tasks: [] });

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

async function initDB() {
  await db.read();
  db.data = db.data || { users: [], tasks: [] };
  await db.write();
}

initDB();

const app = express();
app.use(cors());
app.use(express.json());

function generateToken(user) {
  return jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.slice('Bearer '.length);
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Signup
app.post('/auth/signup', async (req, res) => {
  const { email, username, password } = req.body;
  if (!email || !password || !username) return res.status(400).json({ error: 'Missing fields' });
  await db.read();
  const exists = db.data.users.find(u => u.email === email || u.username === username);
  if (exists) return res.status(400).json({ error: 'User exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = { id: nanoid(), email, username, password: hash, createdAt: Date.now() };
  db.data.users.push(user);
  await db.write();
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, email: user.email, username: user.username } });
});

// Login
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  await db.read();
  const user = db.data.users.find(u => u.email === email);
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, email: user.email, username: user.username } });
});

// Profile
app.get('/profile', authMiddleware, async (req, res) => {
  await db.read();
  const user = db.data.users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ id: user.id, email: user.email, username: user.username, createdAt: user.createdAt });
});

// Tasks CRUD (protected)
app.get('/tasks', authMiddleware, async (req, res) => {
  await db.read();
  const tasks = db.data.tasks.filter(t => t.userId === req.userId);
  res.json(tasks);
});

app.post('/tasks', authMiddleware, async (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  await db.read();
  const task = { id: nanoid(), userId: req.userId, title, description: description || '', completed: false, createdAt: Date.now() };
  db.data.tasks.push(task);
  await db.write();
  res.json(task);
});

app.put('/tasks/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  await db.read();
  const task = db.data.tasks.find(t => t.id === id && t.userId === req.userId);
  if (!task) return res.status(404).json({ error: 'Not found' });
  const { title, description, completed } = req.body;
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = !!completed;
  await db.write();
  res.json(task);
});

app.delete('/tasks/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  await db.read();
  const idx = db.data.tasks.findIndex(t => t.id === id && t.userId === req.userId);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const [removed] = db.data.tasks.splice(idx, 1);
  await db.write();
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
