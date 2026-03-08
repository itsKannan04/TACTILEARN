# Multimodal Accessible Learning Platform - Backend

A comprehensive REST API backend for an accessible learning platform designed for visually impaired, hearing impaired, and deaf-blind learners.

## Features

### 🎙️ Voice Assistant API
- Speech-to-text conversion using Whisper
- AI-powered response generation with Llama 3
- Text-to-speech output with pyttsx3
- Braille conversion for accessibility
- Multiple interaction types: study assistant, lesson explanation, quiz help

### 📚 Lesson Management
- Create and manage educational lessons
- Automatic content simplification
- Braille conversion for lesson content
- Progress tracking per student
- Support for different difficulty levels and subjects

### 🧠 AI Study Assistant
- Ask questions about lessons
- Get simplified explanations
- Contextual learning support
- AI-powered concept explanations

### 📊 Learning Progress Tracking
- Track completion percentage
- Monitor time spent on lessons
- User statistics and progress reports
- Subject-based progress analysis
- Learning leaderboards

### 🎯 Quiz System
- Create quizzes with multiple question types
- Support for: multiple choice, short answer, voice-based answers
- AI-powered answer grading
- Quiz result analytics
- Learning attempt tracking

### 👨‍🏫 Teacher Portal
- Upload educational content (PDF, text, DOCX)
- Automatic content extraction and simplification
- Create lessons from uploaded content
- AI-generated quiz questions
- Student engagement analytics
- Teacher dashboard with statistics

### 🔍 Recommendation Engine
- Personalized learning recommendations
- Similar lesson recommendations
- Learning path generation
- Next lesson suggestions based on activity
- Adaptive difficulty progression

### ⠿ Braille Support
- Automatic text-to-Braille conversion
- Grade 1 Braille with optional contractions
- Comprehensive character mapping
- Reverse conversion support

## Tech Stack

- **Framework**: FastAPI (Python)
- **Database**: SQLite with SQLAlchemy ORM
- **Speech-to-Text**: OpenAI Whisper
- **Text-to-Speech**: pyttsx3
- **AI Engine**: Llama 2/3 (via Ollama)
- **Server**: Uvicorn ASGI
- **PDF Processing**: PyPDF2

## Prerequisites

- Python 3.8+
- ffmpeg (for audio processing)
- Ollama (for local Llama model)
- pip or conda

### Optional Dependencies

- PostgreSQL/MySQL (for production database)

## Installation

### 1. Clone and Setup Python Environment

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Install ffmpeg

**Windows:**
```bash
# Using winget
winget install FFmpeg

# Or using Chocolatey
choco install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install ffmpeg
```

### 4. Setup Ollama (for AI)

Download and install Ollama from [ollama.ai](https://ollama.ai)

```bash
# Pull Llama 2 model
ollama pull llama2

# Start Ollama service (runs on localhost:11434)
ollama serve
```

### 5. Configuration

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Edit `.env`:
```
HOST=0.0.0.0
PORT=8000
DEBUG=False
DATABASE_URL=sqlite:///./accessible_learning.db
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama2
WHISPER_MODEL=base
```

### 6. Initialize Database

```bash
python -c "from database.db import init_db; init_db()"
```

## Running the Server

### Development

```bash
python main.py
# or with uvicorn directly
uvicorn main:app --reload
```

### Production

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

### Interactive API Docs

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### API Endpoints

#### Voice Assistant (`/api/voice`)

```bash
# Process text query
POST /api/voice/process-text
{
  "query": "Explain photosynthesis",
  "query_type": "study_assistant",
  "context": "...optional context..."
}

# Process audio query
POST /api/voice/process-audio
{
  "audio_base64": "...",
  "query_type": "study_assistant"
}

# Upload audio file
POST /api/voice/upload-audio
# (multipart/form-data with file)

# Test services
GET /api/voice/test
```

#### Lessons (`/api/lessons`)

```bash
# Create lesson
POST /api/lessons/create
{
  "title": "Photosynthesis",
  "description": "Understanding photosynthesis",
  "content": "...",
  "subject": "Biology",
  "difficulty_level": "intermediate",
  "duration_minutes": 30,
  "author_id": 1
}

# Get lessons
GET /api/lessons?subject=Biology&difficulty=intermediate

# Get specific lesson
GET /api/lessons/1

# Update lesson
PUT /api/lessons/1

# Delete lesson
DELETE /api/lessons/1

# Publish lesson
POST /api/lessons/1/publish

# Get simplified content
GET /api/lessons/1/simplified

# Get Braille content
GET /api/lessons/1/braille

# Get user progress on lesson
GET /api/lessons/1/progress/1
```

#### Progress (`/api/progress`)

```bash
# Update progress
POST /api/progress/update
{
  "lesson_id": 1,
  "user_id": 1,
  "completion_percentage": 50,
  "time_spent_minutes": 10,
  "is_completed": false
}

# Get user summary
GET /api/progress/user/1

# Get specific lesson progress
GET /api/progress/user/1/lesson/1

# Get subject progress
GET /api/progress/user/1/subject/Biology

# Get leaderboard
GET /api/progress/leaderboard/1

# Get user stats
GET /api/progress/stats/user/1

# Mark lesson complete
POST /api/progress/user/1/lesson/1/complete
```

#### Quiz (`/api/quiz`)

```bash
# Create quiz
POST /api/quiz/create
{
  "lesson_id": 1,
  "title": "Photosynthesis Quiz",
  "description": "Test your knowledge",
  "passing_score": 70.0,
  "questions": [
    {
      "question_text": "What is photosynthesis?",
      "question_type": "multiple_choice",
      "options": {"A": "...", "B": "..."},
      "correct_answer": "A",
      "explanation": "...",
      "points": 1.0
    }
  ]
}

# Get quiz
GET /api/quiz/1

# Publish quiz
POST /api/quiz/1/publish

# Submit answers
POST /api/quiz/submit
{
  "user_id": 1,
  "quiz_id": 1,
  "lesson_id": 1,
  "answers": [
    {
      "question_id": 1,
      "answer_text": "A",
      "audio_base64": "..."
    }
  ]
}

# Get results
GET /api/quiz/1/result/1

# Get history
GET /api/quiz/user/1/history

# Get lesson quizzes
GET /api/quiz/lesson/1/quizzes
```

#### Teacher (`/api/teacher`)

```bash
# Upload content
POST /api/teacher/upload-content
# (multipart/form-data with teacher_id and file)

# Create lesson from upload
POST /api/teacher/create-lesson-from-upload
{
  "content_upload_id": 1,
  "title": "...",
  "description": "...",
  "subject": "...",
  "difficulty_level": "intermediate",
  "duration_minutes": 30
}

# Get teacher uploads
GET /api/teacher/uploads/1

# Get teacher dashboard
GET /api/teacher/dashboard/1

# Generate quiz from content
POST /api/teacher/generate-quiz-from-content
{
  "content_upload_id": 1,
  "quiz_title": "...",
  "num_questions": 5
}

# Get student analytics
GET /api/teacher/student-analytics/1/1
```

#### Recommendations (`/api/recommendations`)

```bash
# Get personalized recommendations
GET /api/recommendations/user/1?limit=5

# Get similar lessons
GET /api/recommendations/similar-lessons/1?limit=5

# Generate learning path
POST /api/recommendations/learning-path/1
{
  "subject": "Biology",
  "difficulty_progression": true
}

# Get next lessons
GET /api/recommendations/next-lessons/1?limit=3
```

## Database Schema

### Core Tables

- **users**: User accounts with disability type and role
- **lessons**: Educational content
- **progress**: User progress on lessons
- **quiz**: Quiz definitions
- **quiz_questions**: Individual quiz questions
- **quiz_attempts**: Quiz submission records
- **quiz_answers**: Individual answer records
- **voice_interactions**: Voice query history
- **content_uploads**: Teacher content uploads

## Frontend Integration

### React/Vue Setup

```javascript
// API configuration
const API_BASE = 'http://localhost:8000/api';

// Example: Process voice query
const processVoiceQuery = async (query) => {
  const response = await fetch(`${API_BASE}/voice/process-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: query,
      query_type: 'study_assistant'
    })
  });
  return response.json();
};

// Example: Get lessons
const getLessons = async (subject) => {
  const response = await fetch(`${API_BASE}/lessons?subject=${subject}`);
  return response.json();
};

// Example: Submit quiz
const submitQuiz = async (userId, quizId, answers) => {
  const response = await fetch(`${API_BASE}/quiz/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      quiz_id: quizId,
      lesson_id: lessonId,
      answers: answers
    })
  });
  return response.json();
};
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `HOST` | `0.0.0.0` | Server host |
| `PORT` | `8000` | Server port |
| `DEBUG` | `False` | Debug mode |
| `DATABASE_URL` | `sqlite:///./accessible_learning.db` | Database connection |
| `CORS_ORIGINS` | Multiple localhost origins | Allowed origins for CORS |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Ollama API endpoint |
| `OLLAMA_MODEL` | `llama2` | Llama model to use |
| `WHISPER_MODEL` | `base` | Whisper model size |
| `TTS_RATE` | `150` | TTS speaking rate (WPM) |
| `TTS_VOLUME` | `0.9` | TTS volume (0-1) |

## Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── requirements.txt        # Python dependencies
├── .env.example           # Environment configuration template
├── database/
│   ├── db.py              # Database connection & initialization
│   ├── models.py          # SQLAlchemy ORM models
│   └── __init__.py
├── services/
│   ├── whisper_service.py  # Speech-to-text service
│   ├── tts_service.py      # Text-to-speech service
│   ├── llama_service.py    # AI reasoning engine
│   ├── braille.py          # Braille conversion
│   ├── simplifier.py       # Content simplification
│   └── __init__.py
├── routers/
│   ├── voice.py            # Voice API endpoints
│   ├── lessons.py          # Lesson management endpoints
│   ├── progress.py         # Progress tracking endpoints
│   ├── quiz.py             # Quiz system endpoints
│   ├── teacher.py          # Teacher portal endpoints
│   ├── recommendation.py   # Recommendation engine endpoints
│   └── __init__.py
├── middleware/
│   └── __init__.py
└── utils/
    └── __init__.py
```

## Performance Optimization

### For Production

1. **Use PostgreSQL** instead of SQLite
2. **Enable Caching**: Add Redis for response caching
3. **Async Processing**: Use Celery for long-running tasks
4. **Load Balancing**: Use Nginx or HAProxy
5. **Model Optimization**: 
   - Use smaller Whisper model (tiny/base)
   - Use optimized Llama model
6. **Database Indexing**: Add indexes on frequently queried columns

### Configuration Example

```bash
# Production startup
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Troubleshooting

### Whisper Not Loading
```
pip install --upgrade openai-whisper
```

### Ollama Connection Error
```
# Ensure Ollama is running
ollama serve

# Check if accessible
curl http://localhost:11434/api/tags
```

### pyttsx3 Issues
```
# Windows: Install espeak
pip install espeak-python-py3

# macOS
brew install espeak

# Linux
sudo apt-get install espeak espeak-ng
```

### Database Locked
```
# Remove and reinitialize
rm accessible_learning.db
python -c "from database.db import init_db; init_db()"
```

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Update documentation
5. Submit pull request

## Security Considerations

- ✅ CORS configured for specific origins
- ✅ Input validation with Pydantic
- ✅ SQL injection prevention (SQLAlchemy ORM)
- ✅ File upload validation
- ⚠️ Add authentication/authorization for production
- ⚠️ Use HTTPS in production
- ⚠️ Implement rate limiting

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
1. Check documentation at `/docs`
2. Review API responses
3. Check server logs
4. Consult troubleshooting section

## Future Enhancements

- [ ] User authentication & authorization
- [ ] Real-time notifications
- [ ] Video content support
- [ ] Mobile app support
- [ ] Advanced analytics dashboard
- [ ] Content versioning
- [ ] Collaborative learning features
- [ ] Accessibility compliance reporting
- [ ] Multi-language support
- [ ] Integration with learning management systems (LMS)
