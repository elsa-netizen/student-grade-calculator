# Student Grade Calculator

A simple full-stack app that calculates a student's total, percentage and grade from their subject marks. It uses no database: the backend calculates the result on each request.

## Tech stack

- **Frontend:** React + Vite, served by Nginx
- **Backend:** Node.js + Express
- **Containers:** Docker and Docker Compose

## Project structure

```
Student-Grade-Calculator-Docker/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/ (App.jsx, main.jsx, style.css)
│   ├── index.html
│   ├── vite.config.js
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Grading scale

| Percentage | Grade |
|-----------|-------|
| 90 and above | S |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| 40–49 | E |
| Below 40 | F |

A student fails if any one subject is below 40.

## Run with Docker

```
docker compose up --build
```

Then open http://localhost:3000

## Deployment

Every push to `main` runs `.github/workflows/ci-cd.yml`: it builds both images, publishes them to GitHub Container Registry (GHCR) and deploys them to an AWS EC2 server, where the app is served on port 8080.

## Run without Docker

Backend:
```
cd backend
npm install
npm start
```

Frontend (in a second terminal):
```
cd frontend
npm install
npm run dev
```

Then open the address Vite shows (usually http://localhost:5173).

## API

`POST /api/grade`

Request:
```json
{ "name": "Anu", "marks": [85, 92, 78] }
```

Response:
```json
{ "name": "Anu", "subjects": 3, "total": 255, "percentage": 85, "grade": "A", "result": "Pass" }
```
