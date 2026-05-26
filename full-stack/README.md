# SkinSync AI

A full-stack skincare assistant: upload a face photo, get a skin-type label and product recommendations. The UI is built with React and Vite; the API is Express; analysis runs through a small Python script (currently a demo stub that returns randomized results).

## Project structure

```
SKINNSYNCC/
├── frontend/SKINNSYNCC/   React + Vite app
├── backend/               Express API (port 5000)
└── ai/                    Python analysis script
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Python](https://www.python.org/) 3.8+ (`python` on your PATH)

## Setup

### 1. Backend

```bash
cd backend
npm install
```

### 2. Frontend

```bash
cd frontend/SKINNSYNCC
npm install
```

### 3. Python

The analyzer uses only the Python standard library. No `pip install` is required for the current demo.

## Run locally

Start the API (from `backend/`):

```bash
npm start
```

Start the frontend (from `frontend/SKINNSYNCC/`):

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The dashboard calls `http://localhost:5000/analyze` when you upload an image.

## Scripts

| Location | Command | Description |
|----------|---------|-------------|
| `backend/` | `npm start` | Run API on port 5000 |
| `frontend/SKINNSYNCC/` | `npm run dev` | Dev server with HMR |
| `frontend/SKINNSYNCC/` | `npm run build` | Production build |
| `frontend/SKINNSYNCC/` | `npm run lint` | ESLint |

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Vanshika-1822/full-stack.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Notes

- Uploaded images are stored in `backend/uploads/` and are not committed (see `.gitignore`).
- The AI layer is a placeholder. Replace `ai/analyze.py` with real vision/model logic when ready.
- Optional hero images: add `bg1.jpg` and `bg2.jpg` under `frontend/SKINNSYNCC/src/assets/` and wire them in `Home.jsx` if you want photo backgrounds instead of gradients.

## License

ISC (backend) — add a root license file if you publish under a specific terms.
