# CodeGuardian – Python Code Analysis Platform

A web app that analyzes Python code for syntax errors, complexity and
security issues.

## How it works

- Syntax check: Python `ast` module (reports the error line)
- Functions, classes, imports: Python `ast` module
- Complexity and maintainability: Radon
- Security issues: Bandit
- No generative AI is used. All results come from static analysis tools.
- The submitted code is analyzed as text and is never executed.

## Tech stack

- Frontend: React + Vite, plain CSS
- Backend: Python + FastAPI

## Run the backend (Terminal 1)

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
cd backend
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

Runs on http://127.0.0.1:8000 (API docs at /docs).

## Run the frontend (Terminal 2)

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
cd frontend
npm run dev
```

Open http://localhost:5173

## First-time setup

Backend:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Frontend:

```powershell
cd frontend
npm install
```

Create `frontend/.env` containing:

```
VITE_API_URL=http://127.0.0.1:8000
```

## Project structure

```
CodeGuardian/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── schemas.py
│   │   └── analyzers/
│   │       ├── syntax_checker.py
│   │       ├── ast_analyzer.py
│   │       ├── complexity_analyzer.py
│   │       └── security_analyzer.py
│   └── requirements.txt
└── frontend/
    └── src/
        ├── api.js
        ├── report.js
        ├── sampleCode.js
        ├── App.jsx
        └── components/
```