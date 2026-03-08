# 📋 QUICK REFERENCE CARD

## 🚀 5-MINUTE STARTUP

### Terminal 1 (Backend)
```powershell
cd "c:\AI ASCEND 26\backend"
.\venv\Scripts\Activate.ps1
python main.py
```

### Terminal 2 (Frontend)
```powershell
cd "c:\AI ASCEND 26\frontend"
npm run dev
```

### Open Browser
- Frontend: http://localhost:3000
- API Docs: http://localhost:8000/docs

---

## 📁 PROJECT STRUCTURE AT A GLANCE

```
c:\AI ASCEND 26\
├── backend/               ← Python/FastAPI server
│   ├── main.py           ← Start here
│   ├── requirements.txt   ← Dependencies
│   ├── .env              ← Create this with API keys
│   ├── routers/          ← API endpoints
│   ├── services/         ← Business logic
│   ├── database/         ← ORM models
│   ├── uploads/          ← User files
│   └── audio/            ← Generated audio
│
├── frontend/             ← React/Vite app
│   ├── package.json      ← Dependencies
│   ├── vite.config.js    ← Configuration
│   └── src/              ← React code
│       ├── pages/        ← 6 pages
│       ├── components/   ← 4 components
│       ├── services/     ← API client
│       └── utils/        ← Helpers
│
├── docs/                 ← Documentation
├── README.md             ← Overview
└── SETUP_AND_RUN_GUIDE.md ← THIS FILE
```

---

## 🔌 API ENDPOINTS (All under /api/)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/voice/transcribe` | POST | Speech → Text |
| `/voice/text-to-speech` | POST | Text → Audio |
| `/voice/braille-convert` | POST | Text → Braille |
| `/lessons/` | GET | List courses |
| `/lessons/{id}` | GET | Course details |
| `/quiz/` | GET | Quizzes |
| `/quiz/{id}` | GET | Quiz questions |
| `/quiz/{id}/submit` | POST | Submit answers |
| `/teacher/upload-lesson` | POST | Upload course |
| `/progress/{user_id}` | GET | User stats |
| `/recommendation/{user_id}` | GET | Suggestions |

---

## 🧪 QUICK TESTS

### Check Backend Health
```bash
curl http://localhost:8000/health
```

### Try Braille API
```bash
curl -X POST http://localhost:8000/api/voice/braille-convert \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"Hello\"}"
```

### List Lessons
```bash
curl http://localhost:8000/api/lessons/
```

---

## ⚙️ ENVIRONMENT SETUP

### Create backend/.env
```
DATABASE_URL=sqlite:///./learning_platform.db
OPENAI_API_KEY=your-key-here
FRONTEND_URL=http://localhost:3000
DEBUG=True
```

---

## 🛠️ COMMON COMMANDS

### Backend
```bash
# Setup
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Run
python main.py

# Reset DB
rm learning_platform.db
```

### Frontend
```bash
# Setup
cd frontend
npm install

# Run dev
npm run dev

# Build for production
npm run build
```

---

## 🚨 COMMON ISSUES

| Problem | Solution |
|---------|----------|
| Port 8000 in use | `netstat -ano \| findstr :8000` then `taskkill /PID <ID> /F` |
| Port 3000 in use | `netstat -ano \| findstr :3000` then `taskkill /PID <ID> /F` |
| Module not found (Python) | `pip install -r requirements.txt` |
| Module not found (Node) | `npm install` |
| CORS errors | Check `FRONTEND_URL` in backend `.env` |
| Can't activate venv | Run as Administrator, check Python path |
| API not responding | Ensure backend is running with `python main.py` |

---

## 📊 TECH STACK

| Component | Technology | Port |
|-----------|-----------|------|
| Frontend | React 18 + Vite | 3000/5173 |
| Backend | FastAPI + Python | 8000 |
| Database | SQLite (dev) | Local file |
| Auth | JWT (ready to implement) | - |
| Styling | Tailwind CSS | - |

---

## 🌐 DEPLOYMENT OPTIONS

### Development (Local)
```bash
python main.py          # Backend
npm run dev             # Frontend
```

### Production (Build)
```bash
npm run build           # Frontend
python main.py          # Backend (with production .env)
```

### Docker
```bash
docker-compose up -d
```

### Cloud (Heroku)
```bash
heroku create app-name
git push heroku main
```

---

## 📞 SUPPORT

- **API Docs**: http://localhost:8000/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/

---

## ✅ CHECKLIST FOR FIRST RUN

- [ ] Python 3.9+ installed (`python --version`)
- [ ] Node.js 16+ installed (`node --version`)
- [ ] Virtual environment created
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] npm packages installed (`npm install`)
- [ ] `.env` file created with API keys
- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can access http://localhost:8000/docs

---

**Version**: 1.0.0 | **Created**: March 7, 2026
