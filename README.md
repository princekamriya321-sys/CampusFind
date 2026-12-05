# 🔍 CampusFind

A lost and found web app for the IIT (ISM) Dhanbad campus. Students can report items, add photos and browse listings in one place.

**Live Demo:** https://campus-find-steel.vercel.app

## Features
- User login and logout
- Report items with title, category, location, description and photo
- Browse listings
- View item details
- Manage your own posts in "My Listings"

## Tech Stack
- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Image storage:** Cloudinary

## Project Structure
```
CampusFind/
├── backend/
│   └── src/   (controllers, db, middlewares, models, routes, utils)
└── frontend/
    └── src/
```

## Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/princekamriya321-sys/CampusFind.git](https://github.com/princekamriya321-sys/CampusFind.git)
cd CampusFind
```

### 2. Set up environment variables
Create `backend/.env` with your MongoDB connection string, Cloudinary credentials and auth secret.

### 3. Run the backend
```bash
cd backend
npm install
npm run dev
```

### 4. Run the frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Author
**Prince Kamriya**
princekamriya321@gmail.com
