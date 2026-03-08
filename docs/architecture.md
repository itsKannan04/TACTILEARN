# Accessible Learning Platform - Architecture

## Overview
This is a full-stack application designed to provide inclusive, accessible learning experiences using AI technologies. The platform supports multiple modalities: voice, text, and Braille.

## System Architecture

### Frontend (React + Vite)
- **Framework**: React 18 with Vite bundler
- **Styling**: Tailwind CSS with accessibility-first approach
- **State Management**: Hooks-based (expandable to Redux/Zustand)
- **API Communication**: Axios
- **Routing**: React Router DOM

**Key Pages**:
- Home: Landing page with accessible navigation
- VoiceAssistant: Speech-to-text, AI response generation
- Lessons: Browse and access lessons
- Quiz: Adaptive quiz system with instant feedback
- TeacherPortal: Lesson upload and management
- Progress: Statistics and learning history

**Components**:
- VoiceRecorder: Web Speech API integration with waveform visualization
- BrailleDisplay: Braille character rendering with word breakdown
- LessonViewer: Multi-section lessons with progress tracking and TTS
- QuizCard: Answer options with feedback

### Backend (FastAPI + Python)
- **Framework**: FastAPI for async, high-performance APIs
- **Database**: SQLAlchemy ORM with SQLite/PostgreSQL support
- **Authentication**: (Ready for JWT implementation)
- **File Handling**: Async file uploads for lessons and PDFs

**API Routes**:
- `/api/voice/` - Speech processing (transcription, TTS, Braille)
- `/api/lessons/` - Lesson management and retrieval
- `/api/teacher/` - Teacher portal endpoints
- `/api/quiz/` - Quiz delivery and adaptive scoring
- `/api/progress/` - User progress tracking
- `/api/recommendation/` - Personalized recommendations

**Services**:
- `whisper_service.py` - Speech-to-text via OpenAI Whisper
- `tts_service.py` - Text-to-speech synthesis
- `llama_service.py` - LLM-based content analysis
- `simplifier.py` - Content simplification for different reading levels
- `braille.py` - Text-to-Braille conversion

### Database Schema
- **Users**: Student/Teacher profiles
- **Lessons**: Course content with sections
- **Progress**: Lesson completion tracking
- **Quizzes**: Quiz definitions and questions
- **QuizResponses**: User quiz submissions and scores

## Accessibility Features
1. **Voice Input/Output**: Full speech interface
2. **Braille Support**: Real-time Braille conversion
3. **Keyboard Navigation**: Complete keyboard accessibility
4. **Screen Reader Support**: ARIA labels and semantic HTML
5. **Reduced Motion**: Respects `prefers-reduced-motion` preference
6. **High Contrast**: CSS variables for theme customization
7. **Text Simplification**: Adaptive content difficulty

## Technology Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Axios
- **Backend**: FastAPI, SQLAlchemy, Pydantic
- **APIs**: OpenAI (Whisper, GPT), Braille Unicode
- **Database**: SQLite (dev), PostgreSQL (prod)
- **Deployment**: Docker-ready structure

## Development Setup

### Frontend
```bash
cd frontend
npm install
npm run dev  # Runs on http://localhost:3000
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py  # Runs on http://localhost:8000
```

## Environment Variables
- `FRONTEND_URL`: Frontend origin for CORS
- `DATABASE_URL`: Database connection string
- `OPENAI_API_KEY`: For Whisper and GPT services
- `LLAMA_MODEL_PATH`: Path to local Llama model (if using local)

## Future Enhancements
- Real-time WebSocket communication for live assistance
- Machine learning for adaptive difficulty
- Mobile app (React Native)
- Multi-language support
- Integration with institutional LMS systems
- Gamification and achievement system
