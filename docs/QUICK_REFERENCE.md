# QUICK REFERENCE

## Start Everything in 2 Minutes

### Terminal 1: Ollama
```bash
ollama serve
# Waits for requests on http://localhost:11434
```

### Terminal 2: Backend
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
# Backend running on http://localhost:8000
```

### Terminal 3: Frontend
```bash
npm start
# Frontend running on http://localhost:3000
```

### Then Visit
- 🌐 Frontend: http://localhost:3000
- 📚 API Docs: http://localhost:8000/docs
- 🏥 Health: http://localhost:8000/health

---

## Most Important API Endpoints

### Voice (Ask Questions)
```bash
POST /api/voice/process-text
{
  "query": "Explain photosynthesis",
  "query_type": "study_assistant"
}
```

### Lessons (Get Content)
```bash
GET /api/lessons
GET /api/lessons/1        # Get specific lesson
POST /api/lessons/create   # Create lesson
```

### Progress (Track Learning)
```bash
GET /api/progress/user/1
POST /api/progress/update
```

### Quiz (Test Knowledge)
```bash
GET /api/quiz/1
POST /api/quiz/submit
GET /api/quiz/1/result/1
```

### Recommendations (Suggest Next)
```bash
GET /api/recommendations/user/1
GET /api/recommendations/similar-lessons/1
POST /api/recommendations/learning-path/1
```

---

## File Structure Quick View

```
backend/
├── main.py                    ← Start here
├── requirements.txt           ← All dependencies
├── .env                       ← Configuration
├── routers/                   ← API endpoints
│   ├── voice.py              ← Voice features
│   ├── lessons.py            ← Content management
│   ├── quiz.py               ← Quizzes
│   ├── progress.py           ← Tracking
│   ├── teacher.py            ← Teacher tools
│   └── recommendation.py      ← Smart suggestions
├── services/                  ← AI/ML services
│   ├── whisper_service.py    ← Speech-to-text
│   ├── tts_service.py        ← Text-to-speech
│   ├── llama_service.py      ← AI reasoning
│   ├── braille.py            ← Braille conversion
│   └── simplifier.py         ← Content simplification
├── database/                  ← Data storage
│   ├── db.py                 ← Connection setup
│   └── models.py             ← Database tables
└── README.md                  ← Full documentation
```

---

## Environment Variables

Copy and save this as `.env`:

```
HOST=0.0.0.0
PORT=8000
DEBUG=False
DATABASE_URL=sqlite:///./accessible_learning.db
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama2
WHISPER_MODEL=base
TTS_RATE=150
TTS_VOLUME=0.9
```

---

## Common Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Run tests
pytest

# Check code quality
flake8 .

# Format code
black .

# Run with auto-reload (development)
uvicorn main:app --reload

# Run with custom port
python main.py  # Edit main.py or use PORT env var

# Initialize empty database
python -c "from database.db import init_db; init_db()"

# View database
sqlite3 accessible_learning.db ".schema"
```

---

## Test Data Creation

### Create Sample User in Frontend
Register through UI, or programmatically:

```python
from database.models import User
from database.db import SessionLocal

db = SessionLocal()
user = User(
    username="student1",
    email="student@example.com",
    full_name="John Student",
    disability_type="visual",
    is_teacher=False
)
db.add(user)
db.commit()
```

### Create Sample Lesson

```bash
curl -X POST http://localhost:8000/api/lessons/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Biology 101",
    "description": "Introduction to biology",
    "content": "Biology is the study of life...",
    "subject": "Biology",
    "difficulty_level": "beginner",
    "duration_minutes": 45,
    "author_id": 1
  }'
```

---

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| "Cannot connect to Ollama" | Run: `ollama serve` in another terminal |
| "Port 8000 in use" | Change port: `PORT=8001 python main.py` |
| "Database locked" | Delete db: `rm accessible_learning.db` |
| "Whisper too slow" | Use tiny model: `WHISPER_MODEL=tiny` |
| "CORS error" | Check CORS_ORIGINS matches your frontend |
| "ffmpeg not found" | Install: `apt install ffmpeg` (Linux) or `brew install ffmpeg` (macOS) |

---

## API Response Examples

### Voice Response
```json
{
  "text": "Photosynthesis is a process...",
  "braille": "⠏⠓⠕⠞⠕...",
  "audio_base64": "//NExAA...",
  "interaction_id": 1
}
```

### Lesson Response
```json
{
  "id": 1,
  "title": "Photosynthesis",
  "subject": "Biology",
  "difficulty_level": "intermediate",
  "content": "...",
  "simplified_content": "...",
  "braille_content": "...",
  "is_published": true
}
```

### Quiz Result Response
```json
{
  "id": 1,
  "score": 85,
  "total_points": 100,
  "percentage": 85.0,
  "is_passed": true,
  "submitted_at": "2024-03-07T10:30:00"
}
```

---

## Feature Checklist

- [x] Speech-to-text (Whisper)
- [x] Text-to-speech (pyttsx3)
- [x] AI responses (Llama)
- [x] Braille conversion
- [x] Content simplification
- [x] Lesson management
- [x] Progress tracking
- [x] Quiz system
- [x] Teacher portal
- [x] Recommendations
- [ ] User authentication (add JWT)
- [ ] Firebase integration (optional)

---

## Performance Tips

1. **Faster startup**: Use smaller models (`tiny` for Whisper, `neural-chat` for Ollama)
2. **Better caching**: Responses are cached after first generation
3. **Database optimization**: Use PostgreSQL for production
4. **Load balancing**: Use Nginx with multiple backend instances

---

## Documentation Links

- 📖 [Full README](./README.md)
- 🚀 [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- 🔌 [Frontend Integration](./FRONTEND_INTEGRATION.md)
- 📚 [API Docs](http://localhost:8000/docs)

---

## Support

Need help? Check these in order:

1. ✅ Is everything running? (Ollama, Backend, Frontend)
2. 📖 Read the README.md
3. 🔍 Check http://localhost:8000/docs for API details
4. 💬 Look at example code in FRONTEND_INTEGRATION.md
5. 🐛 Check the logs for errors

---

**Created**: March 7, 2026  
**Platform**: Multimodal Accessible Learning Platform
