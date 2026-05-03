import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'marble@admin2024';

app.use(cors());
app.use(express.json());

// --- Data helpers ---
const dataDir = path.join(__dirname, 'data');
const productsFile = path.join(dataDir, 'products.json');
const blogsFile = path.join(dataDir, 'blogs.json');

function readJSON(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// --- Auth middleware ---
function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const token = auth.slice(7);
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// --- Auth routes ---
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;
  if (!password || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
});

// --- Products routes ---
app.get('/api/products', (req, res) => {
  res.json(readJSON(productsFile));
});

app.get('/api/products/:id', (req, res) => {
  const products = readJSON(productsFile);
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

app.post('/api/products', requireAuth, (req, res) => {
  const products = readJSON(productsFile);
  const newProduct = { ...req.body };
  if (!newProduct.id) {
    newProduct.id = newProduct.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  if (products.find(p => p.id === newProduct.id)) {
    return res.status(409).json({ error: 'Product with this ID already exists' });
  }
  products.push(newProduct);
  writeJSON(productsFile, products);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', requireAuth, (req, res) => {
  const products = readJSON(productsFile);
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  products[idx] = { ...products[idx], ...req.body, id: req.params.id };
  writeJSON(productsFile, products);
  res.json(products[idx]);
});

app.delete('/api/products/:id', requireAuth, (req, res) => {
  const products = readJSON(productsFile);
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  products.splice(idx, 1);
  writeJSON(productsFile, products);
  res.json({ success: true });
});

// --- Blogs routes ---
app.get('/api/blogs', (req, res) => {
  res.json(readJSON(blogsFile));
});

app.get('/api/blogs/:id', (req, res) => {
  const blogs = readJSON(blogsFile);
  const blog = blogs.find(b => b.id === req.params.id);
  if (!blog) return res.status(404).json({ error: 'Not found' });
  res.json(blog);
});

app.post('/api/blogs', requireAuth, (req, res) => {
  const blogs = readJSON(blogsFile);
  const newBlog = { ...req.body };
  if (!newBlog.id) {
    newBlog.id = newBlog.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  if (!newBlog.date) newBlog.date = new Date().toISOString().split('T')[0];
  if (blogs.find(b => b.id === newBlog.id)) {
    return res.status(409).json({ error: 'Blog with this ID already exists' });
  }
  blogs.push(newBlog);
  writeJSON(blogsFile, blogs);
  res.status(201).json(newBlog);
});

app.put('/api/blogs/:id', requireAuth, (req, res) => {
  const blogs = readJSON(blogsFile);
  const idx = blogs.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  blogs[idx] = { ...blogs[idx], ...req.body, id: req.params.id };
  writeJSON(blogsFile, blogs);
  res.json(blogs[idx]);
});

app.delete('/api/blogs/:id', requireAuth, (req, res) => {
  const blogs = readJSON(blogsFile);
  const idx = blogs.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  blogs.splice(idx, 1);
  writeJSON(blogsFile, blogs);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Stone CMS API running on http://localhost:${PORT}`);
});
