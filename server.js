import express from 'express'
import cors from 'cors'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const app = express()
app.use(cors())
app.use(express.json())

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me'
const PORT = process.env.PORT || 4000

let db
async function initDb() {
  db = await open({ filename: './data.db', driver: sqlite3.Database })
  await db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      is_admin INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      user_id INTEGER,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE SET NULL
    );
  `)
}

function authMiddleware(req, _res, next) {
  const hdr = req.headers.authorization || ''
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null
  if (!token) return next()
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
  } catch {}
  next()
}

app.use(authMiddleware)

// Auth
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, adminCode } = req.body || {}
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' })
  const password_hash = await bcrypt.hash(password, 10)
  const is_admin = adminCode === 'ADMIN2025' ? 1 : 0
  try {
    const result = await db.run(
      'INSERT INTO users (name, email, password_hash, is_admin) VALUES (?,?,?,?)',
      [name, email, password_hash, is_admin]
    )
    const user = { id: result.lastID, name, email, is_admin }
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' })
    res.json({ user, token })
  } catch (e) {
    if (String(e).includes('UNIQUE')) return res.status(409).json({ error: 'Email already registered' })
    res.status(500).json({ error: 'Registration failed' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' })
  const user = await db.get('SELECT * FROM users WHERE email = ?', [email])
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })
  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const payload = { id: user.id, name: user.name, email: user.email, is_admin: !!user.is_admin }
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
  res.json({ user: payload, token })
})

// Reviews
app.get('/api/reviews', async (_req, res) => {
  const list = await db.all('SELECT id, name, email, rating, comment, created_at FROM reviews ORDER BY id DESC LIMIT 100')
  res.json(list)
})

app.post('/api/reviews', async (req, res) => {
  const { name, email, rating, comment } = req.body || {}
  if (!name || !email || !rating || !comment) return res.status(400).json({ error: 'Missing fields' })
  const ratingNum = Number(rating)
  if (!Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) return res.status(400).json({ error: 'Invalid rating' })
  const userId = req.user?.id || null
  try {
    const result = await db.run(
      'INSERT INTO reviews (name, email, rating, comment, user_id) VALUES (?,?,?,?,?)',
      [name, email, ratingNum, comment, userId]
    )
    const created = await db.get('SELECT id, name, email, rating, comment, created_at FROM reviews WHERE id = ?', [result.lastID])
    res.status(201).json(created)
  } catch {
    res.status(500).json({ error: 'Failed to save review' })
  }
})

initDb().then(() => {
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
})


