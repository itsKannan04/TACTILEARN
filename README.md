# Accessible Learning Platform

A comprehensive, AI-powered learning platform designed for accessibility. Features voice-to-text, text-to-speech, Braille support, and adaptive quiz generation.

## 🌟 Features

- **Voice Interface**: Speech-to-text transcription using Whisper
- **Text-to-Speech**: Natural audio responses for lessons and feedback
- **Braille Support**: Real-time Braille conversion for screen readers
- **Adaptive Quizzes**: AI-powered difficulty scaling based on performance
- **Lesson Management**: Teachers can upload and manage lessons
- **Progress Tracking**: Comprehensive learning statistics and history
- **Fully Accessible**: WCAG 2.1 AA compliance, keyboard navigation, screen reader support

## 📁 Project Structure

```
accessible-learning-platform/
├── backend/                 # FastAPI server
│   ├── main.py             # Application entry point
│   ├── requirements.txt     # Python dependencies
│   ├── routers/            # API endpoints
│   ├── services/           # Core business logic
│   ├── database/           # ORM and models
│   ├── uploads/            # Stored lesson files
│   └── audio/              # Generated speech files
│
├── frontend/               # React application
│   ├── package.json       # Node dependencies
│   ├── vite.config.js     # Vite configuration
│   ├── public/            # Static assets
│   └── src/
│       ├── pages/         # Route pages
│       ├── components/    # Reusable components
│       ├── services/      # API client
│       ├── utils/         # Helper functions
│       └── styles/        # Global styles
│
└── docs/                  # Documentation
```

## 🚀 Getting Started

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` for the frontend and `http://localhost:8000` for the API.

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```
DATABASE_URL=sqlite:///./learning_platform.db
OPENAI_API_KEY=your_api_key_here
FRONTEND_URL=http://localhost:3000
```

## 🔧 API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive Swagger documentation.

## 🎯 Key Endpoints

### Voice Processing
- `POST /api/voice/transcribe` - Convert speech to text
- `POST /api/voice/text-to-speech` - Generate audio from text
- `POST /api/voice/braille-convert` - Convert text to Braille

### Lessons
- `GET /api/lessons/` - List all lessons
- `GET /api/lessons/{id}` - Get lesson details
- `POST /api/lessons/{id}/complete` - Mark lesson complete

### Quizzes
- `GET /api/quiz/` - List available quizzes
- `GET /api/quiz/{id}` - Get quiz details
- `POST /api/quiz/{id}/submit` - Submit answers

### Progress & Analytics
- `GET /api/progress/{user_id}` - Get user statistics
- `GET /api/recommendation/{user_id}` - Get personalized recommendations

## ♿ Accessibility Commitment

This platform is built with accessibility as a core feature, not an afterthought:
- Full keyboard navigation
- Screen reader compatible (ARIA labels)
- Color-blind friendly design
- Respects reduced motion preferences
- Supports multiple input methods (voice, keyboard, touch)
- Clear, readable typography with high contrast

## 🤝 Contributing

Contributions are welcome! Please ensure any new features maintain accessibility standards.

## 📄 License

MIT License - See LICENSE file for details

## 📧 Support

For issues and questions, please open an issue on the repository.
