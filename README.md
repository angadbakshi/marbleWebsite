# Marble & Stone — Editorial Website + CMS

A luxury marble and stone product website built with React + Vite, featuring a lightweight CMS backed by a local Express API server with JSON file storage.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS v4 |
| Routing | react-router-dom v7 |
| Animations | motion/react |
| Icons | lucide-react |
| Build tool | Vite 6 |
| Backend API | Express 4, Node.js |
| Auth | JWT (jsonwebtoken) |
| File uploads | multer |
| Data storage | JSON files (no database required) |

---

## Project Structure

```
├── public/
│   └── uploads/          # Uploaded product images (auto-created)
├── server/
│   ├── index.js          # Express API server (port 4000)
│   └── data/
│       ├── products.json # Product catalogue
│       ├── blogs.json    # Blog articles
│       ├── enquiries.json# Contact form submissions
│       └── subscribers.json # Newsletter subscribers
├── src/
│   ├── App.tsx           # Root component + routing
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Collection.tsx      # Product grid (fetches from API)
│   │   ├── TextureSection.tsx
│   │   ├── ContactSection.tsx  # Enquiry form
│   │   ├── Newsletter.tsx      # Subscription form
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloater.tsx
│   └── pages/
│       ├── ProductPage.tsx     # /products/:id
│       ├── BlogsPage.tsx       # /blog
│       ├── BlogPostPage.tsx    # /blog/:id
│       └── AdminPage.tsx       # /admin (CMS panel)
├── .env                  # Environment variables (see below)
├── vite.config.ts
└── package.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create a `.env` file

Create a `.env` file in the project root:

```env
ADMIN_PASSWORD=your-secure-password
JWT_SECRET=your-secret-key
PORT=4000
```

> **Keep this file private — never commit it to version control.**

### 3. Start the API server

```bash
npm run server
```

The API runs on `http://localhost:4000`.

### 4. Start the frontend dev server

In a second terminal:

```bash
npm run dev
```

The site is available at `http://localhost:3000`.

---

## Admin Panel

Visit `http://localhost:3000/admin` and log in with the password set in `ADMIN_PASSWORD`.

### What you can manage

| Tab | Actions |
|-----|---------|
| **Products** | Add / edit / delete products. Upload images from disk or paste a URL. |
| **Blogs** | Write and publish blog articles. |
| **Enquiries** | View contact form submissions. |
| **Subscribers** | View newsletter signups. |

---

## API Endpoints

All write/admin routes require a `Authorization: Bearer <token>` header obtained from `POST /api/auth/login`.

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/login` | `{ password }` → returns JWT token |

### Products
| Method | Route | Auth |
|--------|-------|------|
| GET | `/api/products` | — |
| GET | `/api/products/:id` | — |
| POST | `/api/products` | ✓ |
| PUT | `/api/products/:id` | ✓ |
| DELETE | `/api/products/:id` | ✓ |

### Blogs
| Method | Route | Auth |
|--------|-------|------|
| GET | `/api/blogs` | — |
| GET | `/api/blogs/:id` | — |
| POST | `/api/blogs` | ✓ |
| PUT | `/api/blogs/:id` | ✓ |
| DELETE | `/api/blogs/:id` | ✓ |

### Forms
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/enquiries` | — | Submit contact form |
| GET | `/api/enquiries` | ✓ | List all enquiries |
| DELETE | `/api/enquiries/:id` | ✓ | Delete an enquiry |
| POST | `/api/subscribers` | — | Subscribe to newsletter |
| GET | `/api/subscribers` | ✓ | List all subscribers |
| DELETE | `/api/subscribers/:email` | ✓ | Remove a subscriber |

### File Upload
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/upload` | ✓ | Upload product image (multipart/form-data, field: `image`). Returns `{ url }`. Max 10 MB. JPEG/PNG/WebP/GIF only. |

Uploaded files are stored in `public/uploads/` and served at `/uploads/<filename>`.

---

## Building for Production

```bash
npm run build
```

Static files are output to `dist/`. Serve the Express server and point it to serve the `dist/` folder for a single-server deployment.

---

## Customisation Tips

- **Products & blogs** — Edit `server/data/products.json` and `server/data/blogs.json` directly, or use the admin panel.
- **Styling** — Tailwind CSS v4 with custom tokens defined in `src/index.css` (e.g. `text-editorial-text`, `bg-editorial-bg`).
- **WhatsApp button** — Update the phone number in `src/components/WhatsAppFloater.tsx`.
- **Contact info** — Update address/phone/email in `src/components/ContactSection.tsx`.
