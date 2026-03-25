# 💊 MediFind — Medicine Alternative Finder

A full-stack web application to search for medicine alternatives, view side effects, and manage the medicine database via an admin panel.

---

## 📁 Project Structure

```
medicine-finder/
├── public/                  ← Frontend (served by Express)
│   ├── index.html           ← User search page
│   ├── admin.html           ← Admin panel
│   ├── css/
│   │   ├── style.css        ← Global styles
│   │   └── admin.css        ← Admin-specific styles
│   └── js/
│       ├── script.js        ← Search page logic
│       └── admin.js         ← Admin panel logic
├── server/
│   ├── index.js             ← Express app entry point
│   ├── models/
│   │   └── Medicine.js      ← Mongoose schema
│   ├── routes/
│   │   └── medicines.js     ← REST API routes
│   └── seed.js              ← Seed 10 sample medicines
├── .env.example             ← Environment variable template
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v16+ — https://nodejs.org
- **MongoDB** running locally — https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (free cloud): https://www.mongodb.com/atlas

---

### 1. Install Dependencies

```bash
cd medicine-finder
npm install
```

---

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/medicinefinder
PORT=5000
```

> For MongoDB Atlas, replace MONGO_URI with your connection string.

---

### 3. Seed the Database (optional but recommended)

```bash
node server/seed.js
```

This adds 10 pre-built medicines (Paracetamol, Ibuprofen, Amoxicillin, etc.).

---

### 4. Start the Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

---

### 5. Open in Browser

| Page | URL |
|------|-----|
| 🔍 Search | http://localhost:5000 |
| 🛠 Admin | http://localhost:5000/admin |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/medicines/search?name=xyz` | Search medicine by name |
| GET | `/api/medicines/all` | Get all medicines |
| GET | `/api/medicines/categories` | Get all categories |
| POST | `/api/medicines/add` | Add new medicine |
| PUT | `/api/medicines/:id` | Update medicine |
| DELETE | `/api/medicines/:id` | Delete medicine |

### POST Body Example (`/api/medicines/add`)
```json
{
  "name": "Paracetamol",
  "category": "Pain Relief",
  "description": "Common pain reliever and fever reducer.",
  "alternatives": "Ibuprofen, Aspirin",
  "sideEffects": "Nausea, Liver damage (overdose)"
}
```

---

## ✨ Features

- **Search page** — Instant medicine lookup with alternatives & side effects
- **Admin panel** — Add, edit, delete medicines
- **Filter** — Live-filter medicines in admin list
- **Quick suggestions** — Click medicine pills to instantly search
- **Toasts & feedback** — Visual feedback for all actions
- **10 pre-seeded medicines** — Ready to use out of the box
- **Case-insensitive search** — Finds medicines regardless of capitalization
- **Responsive design** — Works on mobile and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Fonts | Playfair Display + DM Sans |
