# 🚀 ACCESSIBLE LEARNING PLATFORM - COMPLETE SETUP & RUN GUIDE

## 📋 Table of Contents
1. [Project Overview](#overview)
2. [Architecture](#architecture)
3. [Quick Start (Dev)](#quick-start)
4. [Running the Program](#running)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

---

## <a id="overview"></a>📊 PROJECT OVERVIEW

### What is it?
A full-stack, AI-powered accessible learning platform with:
- **Frontend**: React 18 + Vite (modern, fast development)
- **Backend**: FastAPI + Python (async, high-performance APIs)
- **Database**: SQLAlchemy ORM (SQLite for dev, PostgreSQL for prod)
- **AI Services**: Whisper (speech-to-text), TTS, Llama (content analysis), Braille conversion

### Tech Stack Summary
| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite, Tailwind CSS, Axios | UI/UX with accessibility |
| **Backend** | FastAPI, Uvicorn, SQLAlchemy, Pydantic | APIs & business logic |
| **Database** | SQLite (dev), PostgreSQL (prod) | Data persistence |
| **AI/ML** | OpenAI Whisper, LLama, pyttsx3 | Voice & content processing |
| **DevOps** | Docker, Docker Compose | Containerization |

---

## <a id="architecture"></a>🏗️ SYSTEM ARCHITECTURE

### Component Breakdown

```
┌─────────────────────────────────────┐
│     FRONTEND (React + Vite)         │  Port: 3000 or 5173
│  ┌──────────────────────────────┐   │
│  │ Pages:                       │   │
│  │ • Home.jsx                   │   │
│  │ • VoiceAssistant.jsx         │   │
│  │ • Lessons.jsx                │   │
│  │ • Quiz.jsx                   │   │
│  │ • TeacherPortal.jsx          │   │
│  │ • Progress.jsx               │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Components:                  │   │
│  │ • VoiceRecorder              │   │
│  │ • BrailleDisplay             │   │
│  │ • LessonViewer               │   │
│  │ • QuizCard                   │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
           ↕ HTTP/Axios
┌─────────────────────────────────────┐
│    BACKEND (FastAPI + Python)       │  Port: 8000
│  ┌──────────────────────────────┐   │
│  │ API Routes (/api/...)        │   │
│  │ • /voice/                    │   │
│  │ • /lessons/                  │   │
│  │ • /quiz/                     │   │
│  │ • /teacher/                  │   │
│  │ • /progress/                 │   │
│  │ • /recommendation/           │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Services:                    │   │
│  │ • WhisperService (STT)       │   │
│  │ • TTSService (TTS)           │   │
│  │ • LlamaService (AI)          │   │
│  │ • BrailleService             │   │
│  │ • SimplifierService          │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
           ↕ SQLAlchemy
┌─────────────────────────────────────┐
│        DATABASE                     │
│  SQLite (dev) / PostgreSQL (prod)   │
│  ┌──────────────────────────────┐   │
│  │ Tables:                      │   │
│  │ • users                      │   │
│  │ • lessons                    │   │
│  │ • lesson_sections            │   │
│  │ • progress                   │   │
│  │ • quizzes                    │   │
│  │ • quiz_questions             │   │
│  │ • quiz_responses             │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
```

### File Structure
```
accessible-learning-platform/
│
├── backend/
│   ├── main.py                          # FastAPI app entry point
│   ├── requirements.txt                 # Python packages
│   ├── .env                             # Environment variables (create this)
│   │
│   ├── routers/                         # API endpoints
│   │   ├── voice.py                    # Speech processing
│   │   ├── lessons.py                  # Course management
│   │   ├── quiz.py                     # Quiz delivery
│   │   ├── teacher.py                  # Content upload
│   │   ├── progress.py                 # User stats
│   │   └── recommendation.py           # Suggestions
│   │
│   ├── services/                        # Business logic
│   │   ├── whisper_service.py          # Speech-to-text
│   │   ├── tts_service.py              # Text-to-speech
│   │   ├── llama_service.py            # AI analysis
│   │   ├── braille.py                  # Braille conversion
│   │   └── simplifier.py               # Content simplification
│   │
│   ├── database/
│   │   ├── db.py                       # SQLAlchemy setup
│   │   └── models.py                   # ORM models
│   │
│   ├── uploads/                         # Teacher-uploaded files
│   └── audio/                           # Generated audio files
│
├── frontend/
│   ├── package.json                     # Node packages
│   ├── vite.config.js                  # Vite configuration
│   │
│   ├── public/                          # Static assets
│   │
│   └── src/
│       ├── main.jsx                     # Entry point
│       ├── App.jsx                      # Root component
│       ├── index.css                    # Global styles
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── VoiceAssistant.jsx
│       │   ├── Lessons.jsx
│       │   ├── Quiz.jsx
│       │   ├── TeacherPortal.jsx
│       │   └── Progress.jsx
│       │
│       ├── components/
│       │   ├── VoiceRecorder.jsx
│       │   ├── BrailleDisplay.jsx
│       │   ├── LessonViewer.jsx
│       │   └── QuizCard.jsx
│       │
│       ├── services/
│       │   └── api.js                  # Axios API client
│       │
│       ├── styles/
│       │   └── globals.css             # Tailwind + accessibility
│       │
│       └── utils/
│           └── helpers.js              # Utility functions
│
├── docs/
│   ├── architecture.md                 # System design
│   ├── DEPLOYMENT_GUIDE.md            # This file
│   └── ...
│
├── .gitignore                          # Git exclusions
└── README.md                           # Project overview
```

---

## <a id="quick-start"></a>🚀 QUICK START (DEVELOPMENT)

### Prerequisites
- **Python**: 3.9 or higher
- **Node.js**: 16 or higher
- **npm**: 8 or higher
- **Git**: Latest version

### Step 1️⃣: Backend Setup (Terminal 1)

**Windows PowerShell:**
```powershell
cd "c:\AI ASCEND 26"
cd backend

# Create virtual environment
python -m venv venv

# Activate it
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Create .env file with your API keys
# Option 1: Use notepad
notepad .env

# Option 2: Use PowerShell
@"
DATABASE_URL=sqlite:///./learning_platform.db
OPENAI_API_KEY=your-api-key-here
FRONTEND_URL=http://localhost:3000
DEBUG=True
"@ | Out-File -Encoding utf8 .env

# Run the backend
python main.py
```

**macOS/Linux:**
```bash
cd ~/AI\ ASCEND\ 26
cd backend

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cat > .env << EOF
DATABASE_URL=sqlite:///./learning_platform.db
OPENAI_API_KEY=your-api-key-here
FRONTEND_URL=http://localhost:3000
DEBUG=True
EOF

# Run the backend
python main.py
```

**✅ Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Application startup complete
```

### Step 2️⃣: Frontend Setup (Terminal 2)

**Windows PowerShell:**
```powershell
cd "c:\AI ASCEND 26"
cd frontend

# Install Node packages
npm install

# Start dev server
npm run dev
```

**macOS/Linux:**
```bash
cd ~/AI\ ASCEND\ 26
cd frontend

# Install Node packages
npm install

# Start dev server
npm run dev
```

**✅ Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Step 3️⃣: Access the Application

Open in your browser:
- **Frontend**: http://localhost:3000 (or http://localhost:5173)
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs (Interactive Swagger)
- **Health Check**: http://localhost:8000/health

---

## <a id="running"></a>▶️ HOW TO RUN (Complete Instructions)

### Method 1: Manual Startup (Recommended for Development)

#### Terminal 1 - Backend
```bash
cd backend
.\venv\Scripts\Activate.ps1        # Windows
source venv/bin/activate           # macOS/Linux
python main.py
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Method 2: Using npm/pip Scripts

#### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Method 3: Docker (Production-like)

#### Build & Run
```bash
# From project root
docker-compose up -d
```

#### Access
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

#### Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

#### Stop
```bash
docker-compose down
```

---

## <a id="deployment"></a>🌐 DEPLOYMENT OPTIONS

### Option 1: Local Development Server ✅ (Easy)
**Best for**: Testing, demonstration
**Time**: 5 minutes

```bash
# Terminal 1
cd backend && python main.py

# Terminal 2
cd frontend && npm run dev
```

### Option 2: Production Build (Moderate)
**Best for**: Testing production build locally
**Time**: 10 minutes

```bash
# Frontend
cd frontend
npm run build
npx serve -s dist -l 3000

# Backend (with production settings)
cd backend
python main.py  # Use production .env
```

### Option 3: Heroku (Easy Cloud)
**Best for**: Quick cloud deployment
**Time**: 20 minutes

```bash
# Install Heroku CLI first
heroku login

# Backend
cd backend
heroku create your-app-api
heroku config:set OPENAI_API_KEY=your_key
heroku config:set FRONTEND_URL=https://your-app-frontend.herokuapp.com
git push heroku main

# Frontend
cd frontend
heroku create your-app-frontend
npm run build
git push heroku main
```

### Option 4: AWS EC2 (Standard)
**Best for**: Scalable production
**Time**: 1-2 hours

1. **Launch EC2 instance** (Ubuntu 22.04, t2.micro free tier)
2. **Connect via SSH**
3. **Install dependencies**:
   ```bash
   sudo apt update && sudo apt install python3-pip python3-venv nodejs npm
   ```
4. **Clone repository**:
   ```bash
   git clone https://github.com/your-repo/project.git
   cd project
   ```
5. **Setup backend with PM2** (process manager):
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   npm install -g pm2
   pm2 start "python main.py" --name "alp-backend"
   ```
6. **Setup frontend**:
   ```bash
   cd frontend
   npm install
   npm run build
   npm install -g serve
   pm2 start "serve -s dist -l 3000" --name "alp-frontend"
   ```
7. **Save PM2 processes**:
   ```bash
   pm2 save
   pm2 startup
   ```

### Option 5: Docker Compose (Professional)
**Best for**: Multi-container orchestration
**Time**: 30 minutes

See: [Docker Compose in DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md#docker-deployment)

---

## 📝 ENVIRONMENT VARIABLES

### Backend (.env file)
```env
# Database
DATABASE_URL=sqlite:///./learning_platform.db
# For PostgreSQL: DATABASE_URL=postgresql://user:password@localhost/db

# API Keys
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
LLAMA_API_KEY=optional-key

# Frontend
FRONTEND_URL=http://localhost:3000

# Deployment
DEBUG=False  # Set to False in production
LOG_LEVEL=INFO
SERVER_PORT=8000
SERVER_HOST=0.0.0.0
```

### Frontend (.env.local or vite.config.js)
Frontend proxies to backend via `vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    changeOrigin: true,
  }
}
```

---

## 🧪 TESTING THE APPLICATION

### 1. Health Check
```bash
curl http://localhost:8000/health
# Response: {"status":"healthy"}
```

### 2. API Documentation
Visit: http://localhost:8000/docs
- Try out API endpoints with Swagger UI
- See request/response examples

### 3. Frontend Features
- Navigate to http://localhost:3000
- Test voice recording (VoiceAssistant page)
- Browse lessons
- Take quizzes
- Check progress

### 4. Test API Endpoints
```bash
# List lessons
curl http://localhost:8000/api/lessons/

# Get quiz list
curl http://localhost:8000/api/quiz/

# Transcribe audio (with file upload)
curl -X POST -F "file=@audio.wav" http://localhost:8000/api/voice/transcribe

# Convert to Braille
curl -X POST -H "Content-Type: application/json" \
  -d '{"text":"Hello"}' \
  http://localhost:8000/api/voice/braille-convert
```

---

## 🔍 TROUBLESHOOTING

### Backend Issues

#### Port 8000 Already In Use
```powershell
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill -9
```

#### Virtual Environment Not Activating
```powershell
# Windows - Run as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\venv\Scripts\Activate.ps1
```

#### Import Errors
```bash
# Reinstall dependencies
pip uninstall -r requirements.txt -y
pip install -r requirements.txt
```

#### Database Errors
```bash
# Reset database
rm learning_platform.db
# On first run, database is auto-created
python main.py
```

### Frontend Issues

#### Port 3000/5173 Already In Use
```powershell
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

#### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Build Errors
```bash
npm run build -- --verbose  # See detailed errors
npm cache clean --force
npm install
```

### CORS Errors
**Error**: "Access to XMLHttpRequest blocked by CORS"
**Solution**:
```python
# In backend/main.py - ensure FRONTEND_URL matches
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    os.getenv("FRONTEND_URL", "http://localhost:3000"),
]
```

### API Connection Failed
**Error**: Network request to `http://localhost:8000` failed
**Solution**:
1. Ensure backend is running (`python main.py`)
2. Check `vite.config.js` has correct proxy target
3. Clear browser cache (Ctrl+Shift+Delete)

---

## 📊 DATABASE MANAGEMENT

### View Database Contents (SQLite)
```bash
# Open SQLite CLI
sqlite3 learning_platform.db

# List tables
.tables

# View schema
.schema users

# Query data
SELECT * FROM lessons;

# Exit
.quit
```

### Reset Database
```bash
# Delete existing database
rm learning_platform.db

# Auto-recreated on next backend run
python main.py
```

### Database Backups
```bash
# Create backup
cp learning_platform.db learning_platform.db.backup

# Restore from backup
cp learning_platform.db.backup learning_platform.db
```

---

## 📈 PERFORMANCE TIPS

### Frontend Optimization
```bash
# Build for production (minified, optimized)
npm run build

# Preview production build locally
npm run preview
```

### Backend Optimization
- Use async database queries (built-in with SQLAlchemy)
- Enable caching headers
- Implement rate limiting for public APIs
- Use connection pooling

### Database Optimization
```sql
-- Create indexes on frequently queried columns
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_lesson_category ON lessons(category);
```

---

## 🔐 SECURITY NOTES

### Before Production Deployment
- [ ] Set `DEBUG=False` in backend `.env`
- [ ] Never commit `.env` files to Git
- [ ] Use strong `OPENAI_API_KEY` (consider rotating regularly)
- [ ] Setup HTTPS/SSL certificates
- [ ] Implement authentication (JWT) in API routes
- [ ] Add rate limiting to prevent abuse
- [ ] Validate all file uploads (teacher portal)
- [ ] Sanitize user input
- [ ] Keep dependencies updated: `pip list --outdated`

---

## 📞 QUICK REFERENCE

| Task | Command |
|------|---------|
| **Start Backend** | `python main.py` (from backend dir) |
| **Start Frontend** | `npm run dev` (from frontend dir) |
| **View API Docs** | http://localhost:8000/docs |
| **Reset Database** | `rm learning_platform.db` |
| **Install deps** | `pip install -r requirements.txt` (backend) or `npm install` (frontend) |
| **Build frontend** | `npm run build` |
| **Run tests** | `pytest` (backend) or `npm test` (frontend) |
| **View logs** | Terminal output or `docker-compose logs -f` |
| **Stop services** | Ctrl+C in terminals or `docker-compose down` |

---

## 📚 ADDITIONAL RESOURCES

- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
- **SQLAlchemy**: https://docs.sqlalchemy.org/
- **Docker**: https://docs.docker.com/
- **Heroku**: https://devcenter.heroku.com/

---

**Created**: March 7, 2026
**Version**: 1.0.0
**Status**: Ready for Development & Deployment
