# DEPLOYMENT & STARTUP GUIDE

## Complete System Architecture

```
Frontend (React)           Backend (FastAPI)          AI Services
├─ App.jsx                ├─ main.py                ├─ Ollama (Llama 2/3)
├─ Components             ├─ routers/               ├─ OpenAI Whisper
├─ Pages                  │  ├─ voice.py           ├─ pyttsx3 TTS
└─ Services               │  ├─ lessons.py         └─ Braille Converter
   └─ api.js              │  ├─ quiz.py
                          │  ├─ teacher.py
                          │  └─ recommendation.py
                          └─ database/
                             ├─ db.py
                             └─ models.py
```

## Prerequisites Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] ffmpeg installed
- [ ] Git installed
- [ ] Ollama installed and Llama2 model pulled
- [ ] VS Code or IDE
- [ ] 4GB+ available RAM for AI services

## Installation Steps

### Step 1: Backend Setup (5-10 minutes)

```bash
# Navigate to backend directory
cd backend

# Run setup script
python setup.py

# This will:
# ✓ Create virtual environment
# ✓ Install Python dependencies
# ✓ Initialize database
# ✓ Create .env file

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

### Step 2: Configure Environment

**File: `backend/.env`**

```
# Server
HOST=0.0.0.0
PORT=8000
DEBUG=False

# Database
DATABASE_URL=sqlite:///./accessible_learning.db

# CORS - Allow frontend origins
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173

# Ollama AI
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama2

# Whisper STT
WHISPER_MODEL=base

# TTS Settings
TTS_RATE=150
TTS_VOLUME=0.9
```

### Step 3: Start Ollama Service

**Terminal 1: Ollama**

```bash
# Start Ollama (runs as service on Windows, background on Mac/Linux)

# Windows - May already be running as service:
ollama serve

# macOS/Linux:
ollama serve

# Verify it's working:
curl http://localhost:11434/api/tags

# Expected output should show loaded models
```

**Pull Models (if not already done):**

```bash
ollama pull llama2
# Takes 5-10 minutes on first run, cached afterwards
```

### Step 4: Start Backend Server

**Terminal 2: Backend**

```bash
cd backend

# Activate virtual environment
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Start server
python main.py
# or
uvicorn main:app --reload

# Expected output:
# INFO:     Started server process
# INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 5: Setup Frontend

**Terminal 3: Frontend**

```bash
cd ..  # Go back to root

# Install dependencies (one time)
npm install

# Create .env for frontend
cat > .env << EOF
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_DEBUG=true
EOF

# Start development server
npm start

# Expected output:
# webpack compiled successfully
# Compiled successfully!
# You can now view app in the browser.
```

### Step 6: Access the Platform

Open your browser and navigate to:

- **Frontend**: http://localhost:3000
- **Backend API Docs**: http://localhost:8000/docs
- **Backend ReDoc**: http://localhost:8000/redoc
- **Backend Health**: http://localhost:8000/health

## Using Docker (Alternative)

### Docker Setup (10-15 minutes)

```bash
# In project root directory

# Build and start all services
docker-compose up --build

# Services will start in order:
# 1. Ollama (11434)
# 2. Backend (8000)
# 3. Frontend (3000) - optional

# Access the same URLs as above
```

**Docker Troubleshooting:**

```bash
# Check running containers
docker ps

# View logs
docker-compose logs -f backend
docker-compose logs -f ollama

# Stop all services
docker-compose down

# Remove volumes (reset database)
docker-compose down -v
```

## Verification Checklist

After startup, verify everything works:

### Backend Health

```bash
# Check backend status
curl http://localhost:8000/health

# Expected response:
# {"status":"healthy","service":"Multimodal Accessible Learning Platform"}

# Check all services
curl http://localhost:8000/api/services/status

# Expected response includes all services
```

### Frontend

- [ ] Page loads without errors
- [ ] Navigation works
- [ ] Buttons are clickable

### Voice API

```bash
# Test voice processing
curl -X POST http://localhost:8000/api/voice/process-text \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is photosynthesis?",
    "query_type": "study_assistant"
  }'

# Should return: text, braille, audio_base64, interaction_id
```

### Lessons API

```bash
# Get all lessons
curl http://localhost:8000/api/lessons

# Should return: list of lessons (empty on first run)
```

## Common Issues & Solutions

### Issue: "Cannot connect to Ollama"

**Solution:**
```bash
# Verify Ollama is running
curl http://localhost:11434/api/tags

# Restart Ollama if needed
# Windows: Restart the Ollama service
# macOS/Linux: Kill and restart
pkill ollama
ollama serve
```

### Issue: "Port 8000 already in use"

**Solution:**
```bash
# Find process using port
netstat -ano | findstr :8000  # Windows
lsof -i :8000  # macOS/Linux

# Kill process or use different port
# Edit .env: PORT=8001
```

### Issue: "Port 3000 already in use"

**Solution:**
```bash
# Use different port in frontend
npm start -- --port 3001
```

### Issue: "Whisper model not loading"

**Solution:**
```bash
# Download model manually
python -c "import whisper; whisper.load_model('base')"

# Or use tiny model (smaller, faster)
# Edit .env: WHISPER_MODEL=tiny
```

### Issue: "Database locked"

**Solution:**
```bash
# Remove old database
rm backend/accessible_learning.db

# Or reset with Docker
docker-compose down -v
docker-compose up
```

## Production Deployment

### AWS EC2 Setup

```bash
# 1. Launch Ubuntu 22.04 instance (t3.medium or larger)

# 2. Install dependencies
sudo apt update
sudo apt install -y python3.11 python3-pip nodejs npm ffmpeg espeak-ng

# 3. Install Ollama
curl https://ollama.ai/install.sh | sh

# 4. Clone repository
git clone <your-repo>
cd <project>

# 5. Setup backend
cd backend
pip install -r requirements.txt
ollama pull llama2 &  # Background process

# 6. Setup frontend
cd ..
npm install
npm run build

# 7. Start backend with Gunicorn
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000

# 8. Serve frontend with nginx or similar
npm install -g serve
serve -s build -l 3000
```

### Environment Variables for Production

```bash
# backend/.env
HOST=0.0.0.0
PORT=8000
DEBUG=False
DATABASE_URL=postgresql://user:pass@host:5432/db  # Use PostgreSQL
CORS_ORIGINS=https://your-domain.com,https://www.your-domain.com
OLLAMA_BASE_URL=http://localhost:11434
```

### SSL/HTTPS Setup

```bash
# Use Let's Encrypt with Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d your-domain.com

# Configure nginx to use SSL certificates
```

### Monitoring & Logging

```python
# Enable detailed logging in production
import logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)
```

## Performance Optimization

### For Production

1. **Use PostgreSQL** instead of SQLite:
   ```bash
   pip install psycopg2
   export DATABASE_URL=postgresql://user:pass@localhost:5432/learning_db
   ```

2. **Enable Caching**:
   ```bash
   pip install redis
   # Configure in backend
   ```

3. **Use Smaller Models**:
   ```
   WHISPER_MODEL=tiny  # 75MB vs 140MB for base
   OLLAMA_MODEL=neural-chat  # Lightweight model
   ```

4. **Load Balancing** with Nginx:
   ```nginx
   upstream backend {
       server localhost:8000;
       server localhost:8001;
   }
   ```

5. **Database Optimization**:
   ```sql
   -- Add indexes
   CREATE INDEX idx_user_id ON progress(user_id);
   CREATE INDEX idx_lesson_id ON progress(lesson_id);
   ```

## Testing the Full System

### 1. Teacher Workflow

```bash
# Create lesson
curl -X POST http://localhost:8000/api/lessons/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Photosynthesis Basics",
    "description": "Learn the basics of photosynthesis",
    "content": "Photosynthesis is the process...",
    "subject": "Biology",
    "difficulty_level": "intermediate",
    "duration_minutes": 30,
    "author_id": 1
  }'

# Publish lesson
curl -X POST http://localhost:8000/api/lessons/1/publish

# Create quiz
curl -X POST http://localhost:8000/api/quiz/create \
  -H "Content-Type: application/json" \
  -d '{
    "lesson_id": 1,
    "title": "Photosynthesis Quiz",
    "description": "Test your knowledge",
    "passing_score": 70,
    "questions": [...]
  }'
```

### 2. Student Workflow

```bash
# Get lessons
curl http://localhost:8000/api/lessons

# Get progress
curl http://localhost:8000/api/progress/user/1

# Ask question
curl -X POST http://localhost:8000/api/voice/process-text \
  -H "Content-Type: application/json" \
  -d '{"query": "Explain photosynthesis"}'

# Take quiz
curl -X POST http://localhost:8000/api/quiz/submit \
  -H "Content-Type: application/json" \
  -d '{"user_id": 1, "quiz_id": 1, ...}'

# Get recommendations
curl http://localhost:8000/api/recommendations/user/1
```

## Maintenance

### Regular Backups

```bash
# Backup database
sqlite3 backend/accessible_learning.db ".backup backup.db"

# Or with PostgreSQL
pg_dump learning_db > backup.sql
```

### Log Rotation

```bash
# View logs
tail -f backend/app.log

# Or with Docker
docker-compose logs -f backend
```

### Update Dependencies

```bash
# Check for updates
pip list --outdated

# Update
pip install --upgrade package-name

# Update requirements.txt
pip freeze > requirements.txt
```

## Support Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com
- **SQLAlchemy Docs**: https://docs.sqlalchemy.org
- **Ollama Repository**: https://github.com/ollama/ollama
- **Whisper Documentation**: https://github.com/openai/whisper
- **React Documentation**: https://react.dev

## Getting Help

1. Check API documentation: http://localhost:8000/docs
2. Review example code in `FRONTEND_INTEGRATION.md`
3. Check backend logs for error messages
4. Verify all services are running properly
5. Check CORS configuration if frontend can't connect

## Next Steps

1. ✅ Start backend and frontend
2. ✅ Login with test user
3. ✅ Create sample lesson
4. ✅ Test voice assistant
5. ✅ Take a quiz
6. ✅ Check progress tracking
7. ✅ Deploy to production

Enjoy your Multimodal Accessible Learning Platform!
