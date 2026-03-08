# 📊 VISUAL SYSTEM ARCHITECTURE & DATA FLOW

## 🏗️ THREE-TIER ARCHITECTURE

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                       PRESENTATION LAYER                           ┃
┃                  (React 18 + Vite + Tailwind)                      ┃
┃                    📱 Client-Side Application                      ┃
┃                                                                     ┃
┃  ┌─────────────┐  ┌────────────┐  ┌──────────┐  ┌────────────┐  ┃
┃  │   Home      │  │   Voice    │  │ Lessons  │  │    Quiz    │  ┃
┃  │   Page      │  │ Assistant  │  │   Page   │  │    Page    │  ┃
┃  └─────────────┘  └────────────┘  └──────────┘  └────────────┘  ┃
┃  ┌──────────────────┐  ┌──────────────────┐                        ┃
┃  │ TeacherPortal    │  │    Progress      │                        ┃
┃  │    (Upload)      │  │    Dashboard     │                        ┃
┃  └──────────────────┘  └──────────────────┘                        ┃
┃                                                                     ┃
┃  Components:                                                        ┃
┃  • VoiceRecorder    • BrailleDisplay    • LessonViewer  • QuizCard ┃
┃                                                                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                              ↕ Axios HTTP
                         (/api/* endpoints)
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                      APPLICATION LAYER                             ┃
┃                   (FastAPI + Python + Uvicorn)                     ┃
┃                    ⚙️  Server-Side API Service                     ┃
┃                                                                     ┃
┃  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             ┃
┃  │ /api/voice/  │  │ /api/lessons/│  │ /api/quiz/   │ (Routers)   ┃
┃  └──────────────┘  └──────────────┘  └──────────────┘             ┃
┃  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             ┃
┃  │ /api/teacher/│  │/api/progress/│  │/api/recommend│             ┃
┃  └──────────────┘  └──────────────┘  └──────────────┘             ┃
┃                                                                     ┃
┃  Services (Business Logic):                                        ┃
┃  • WhisperService     • TTSService      • LlamaService            ┃
┃  • BrailleService     • SimplifierService                          ┃
┃                                                                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                        ↕ SQLAlchemy ORM
                    (Database Query Engine)
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                       DATA LAYER                                    ┃
┃                  (SQLite / PostgreSQL + ORM)                       ┃
┃                    💾 Persistent Data Storage                      ┃
┃                                                                     ┃
┃  ┌────────────────────────────────────────────────────────────┐  ┃
┃  │                    Database Tables                         │  ┃
┃  │ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │  ┃
┃  │ │  Users   │ │ Lessons  │ │  Progress│ │Quiz + Answers│  │  ┃
┃  │ ├──────────┤ ├──────────┤ ├──────────┤ └──────────────┘  │  ┃
┃  │ │ id       │ │ id       │ │ id       │                   │  ┃
┃  │ │ email    │ │ title    │ │ user_id  │                   │  ┃
┃  │ │ name     │ │ content  │ │ lesson_id│                   │  ┃
┃  │ │ role     │ │ category │ │ % done   │                   │  ┃
┃  │ └──────────┘ └──────────┘ └──────────┘                   │  ┃
┃  └────────────────────────────────────────────────────────────┘  ┃
┃                                                                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

---

## 🔄 USER JOURNEY & DATA FLOW

### Journey 1: Student Learning

```
START: Student Opens App
│
├─→ Frontend Page: Home.jsx
│   └─→ Display: Landing with navigation buttons
│       └─→ User clicks "Start Learning"
│
├─→ Frontend Page: Lessons.jsx
│   ├─→ API Call: GET /api/lessons/
│   │   └─→ Backend Router: routers/lessons.py → get_all_lessons()
│   │       └─→ DB Query: SELECT * FROM lessons
│   │           └─→ Returns: [Lesson1, Lesson2, ...]
│   │
│   └─→ Display: Lesson list with search/filter
│       └─→ User clicks on "Lesson 1"
│
├─→ Frontend Component: LessonViewer.jsx
│   ├─→ API Call: GET /api/lessons/{lesson_id}
│   │   └─→ Backend: Returns lesson + sections
│   │
│   ├─→ Display: Multi-section lesson content
│   │   ├─→ Section 1, 2, 3... (navigation)
│   │   ├─→ Progress bar
│   │   └─→ Read-aloud button
│   │
│   └─→ User reads/listens to content
│       └─→ User clicks "Mark Complete"
│           └─→ API Call: POST /api/lessons/{id}/complete
│               └─→ Backend: Creates Progress record in DB
│                   └─→ Returns: {"status": "completed"}
│
├─→ Frontend Page: Quiz.jsx
│   ├─→ API Call: GET /api/quiz/
│   │   └─→ Returns: List of available quizzes
│   │
│   └─→ Display: Quiz selection
│       └─→ User clicks "Start Quiz"
│
├─→ Frontend Component: QuizCard.jsx (Multiple)
│   ├─→ API Call: GET /api/quiz/{quiz_id}
│   │   └─→ Returns: [Question1, Question2, Question3...]
│   │
│   ├─→ Display: Question with answer options
│   │   └─→ User selects answer
│   │       └─→ Shows feedback (correct/incorrect)
│   │           └─→ Shows next button
│   │
│   └─→ Repeat for all questions
│       └─→ User clicks "Submit Quiz"
│           └─→ API Call: POST /api/quiz/{id}/submit
│               └─→ Backend: Scores answers
│                   └─→ Creates QuizResponse in DB
│                       └─→ Returns: {"score": 85, "feedback": [...]}
│
├─→ Frontend Page: Progress.jsx
│   ├─→ API Call: GET /api/progress/{user_id}
│   │   └─→ Returns: stats, completed lessons, quiz history
│   │
│   └─→ Display: Learning dashboard with charts
│       └─→ User sees achievements & recommendations
│
└─→ END: User continues learning

Time: 30-60 minutes
Data Stored: Progress, QuizResponse records
```

### Journey 2: Teacher Upload

```
START: Teacher Opens App
│
├─→ Frontend Page: TeacherPortal.jsx
│   ├─→ Display: Upload form with fields
│   │   ├─→ Title input
│   │   ├─→ Description textarea
│   │   ├─→ Category dropdown
│   │   └─→ File picker (PDF/TXT/DOCX)
│   │
│   └─→ Teacher fills form & selects file
│       └─→ Teacher clicks "Upload"
│           └─→ API Call: POST /api/teacher/upload-lesson
│               ├─→ Content-Type: multipart/form-data
│               ├─→ Body: {title, description, category, file}
│               │
│               └─→ Backend Router: routers/teacher.py
│                   ├─→ Validate file type & size
│                   ├─→ Save file to backend/uploads/
│                   ├─→ Parse content from file
│                   ├─→ Create Lesson record in DB
│                   │   └─→ INSERT INTO lessons VALUES(...)
│                   ├─→ Auto-create LessonSections
│                   │   └─→ INSERT INTO lesson_sections VALUES(...)
│                   │
│                   └─→ Return: {"lesson_id": "123", "status": "created"}
│
├─→ Frontend receives confirmation
│   └─→ Display: "Course uploaded successfully!"
│
├─→ Teacher views uploaded courses
│   ├─→ API Call: GET /api/teacher/my-lessons
│   │   └─→ Backend: SELECT * FROM lessons WHERE teacher_id = ...
│   │       └─→ Returns: List of teacher's courses
│   │
│   └─→ Display: Teacher's courses list
│       └─→ Options: Edit, Delete, View analytics
│
└─→ END: Course available for students

Time: 5-10 minutes
Data Stored: Lesson, LessonSection records + file
```

### Journey 3: Voice Assistant

```
START: User clicks VoiceAssistant page
│
├─→ Frontend Page: VoiceAssistant.jsx
│
├─→ Frontend Component: VoiceRecorder.jsx
│   ├─→ Initialize Web Speech API
│   ├─→ Display: "Click to Record" button
│   │
│   └─→ User clicks & speaks
│       ├─→ Browser captures audio (via microphone)
│       ├─→ Display: Waveform animation
│       └─→ User stops recording
│           └─→ Audio saved to browser memory (Blob)
│               └─→ Convert to file
│                   └─→ API Call: POST /api/voice/transcribe
│                       ├─→ Content-Type: multipart/form-data
│                       ├─→ Body: {file: AudioBlob}
│                       │
│                       └─→ Backend Router: routers/voice.py
│                           ├─→ Service: WhisperService.transcribe()
│                           ├─→ Call OpenAI Whisper API
│                           │   └─→ Whisper API: speech → text
│                           │
│                           └─→ Return: {"text": "transcribed text", "confidence": 0.95}
│
├─→ Display: Transcribed text
│   └─→ User sees what they said
│
├─→ Braille Component: BrailleDisplay.jsx
│   ├─→ API Call: POST /api/voice/braille-convert
│   │   ├─→ Body: {"text": "transcribed text"}
│   │   │
│   │   └─→ Backend Service: BrailleService.text_to_braille()
│   │       └─→ Return: {"braille": "⠓⠑⠇⠇⠕"}
│   │
│   └─→ Display: Braille with breakdown
│       └─→ Show character mapping
│
├─→ TTS Component (Auto)
│   ├─→ API Call: POST /api/voice/text-to-speech
│   │   ├─→ Body: {"text": "transcribed text", "language": "en"}
│   │   │
│   │   └─→ Backend Service: TTSService.synthesize()
│   │       ├─→ Generate audio file
│   │       ├─→ Save to backend/audio/
│   │       └─→ Return: {"audio_url": "/api/voice/audio/file.mp3"}
│   │
│   └─→ Display: Play button
│       └─→ User listens to TTS response
│
└─→ END: Full multi-modal response received

Time: 10-30 seconds
Data Used: No DB storage (session only)
```

---

## 📊 API REQUEST/RESPONSE EXAMPLES

### Example 1: Get Lessons
```
REQUEST
─────────────────────────────────────────
GET /api/lessons/?skip=0&limit=10&search=math

RESPONSE (200 OK)
─────────────────────────────────────────
{
  "lessons": [
    {
      "id": "lesson_001",
      "title": "Algebra Basics",
      "description": "Introduction to algebra",
      "category": "Math",
      "teacher_id": "teacher_123",
      "created_at": "2026-03-07T10:00:00Z"
    },
    {
      "id": "lesson_002",
      "title": "Geometry",
      "description": "Shapes and angles",
      "category": "Math",
      "teacher_id": "teacher_456",
      "created_at": "2026-03-07T11:00:00Z"
    }
  ],
  "total": 2,
  "skip": 0,
  "limit": 10
}
```

### Example 2: Submit Quiz
```
REQUEST
─────────────────────────────────────────
POST /api/quiz/quiz_001/submit
Content-Type: application/json

{
  "user_id": "student_123",
  "answers": {
    "q1": "option_b",
    "q2": "option_a",
    "q3": "option_c"
  }
}

RESPONSE (200 OK)
─────────────────────────────────────────
{
  "quiz_id": "quiz_001",
  "score": 66.67,
  "percentage": 67,
  "feedback": [
    {"question": "q1", "correct": true},
    {"question": "q2", "correct": false, "explanation": "..."},
    {"question": "q3", "correct": true}
  ]
}
```

### Example 3: Transcribe Audio
```
REQUEST
─────────────────────────────────────────
POST /api/voice/transcribe
Content-Type: multipart/form-data

file: [Audio file binary data]

RESPONSE (200 OK)
─────────────────────────────────────────
{
  "text": "Hello, I want to learn about photosynthesis",
  "confidence": 0.98,
  "duration": 3.5,
  "language": "en"
}
```

---

## 🗂️ DATABASE RELATIONSHIP DIAGRAM

```
┌─────────────┐
│    Users    │
├─────────────┤
│ id (PK)     │
│ email       │
│ name        │
│ role        │ ──┐ (1:N)
│ created_at  │  │
│ updated_at  │  │
└─────────────┘  │
                 │
        ┌────────┴──────────┬──────────────┐
        ↓                   ↓              ↓
┌──────────────┐    ┌──────────────┐  ┌────────────────┐
│  Lessons     │    │  Progress    │  │ QuizResponse   │
├──────────────┤    ├──────────────┤  ├────────────────┤
│ id (PK)      │    │ id (PK)      │  │ id (PK)        │
│ title        │    │ user_id (FK) │  │ user_id (FK)   │
│ content      │    │ lesson_id    │  │ quiz_id (FK)   │
│ category     │    │ (FK)         │  │ score          │
│ teacher_id   │──┐ │ percentage   │  │ completed_at   │
│ (FK)         │  │ │ completed_at │  └────────────────┘
│ created_at   │  │ └──────────────┘
└──────────────┘  │
        │         │
        └─────────┘
        (1:N)
        │
        ↓
┌────────────────────┐
│ LessonSections     │
├────────────────────┤
│ id (PK)            │
│ lesson_id (FK) ────┼─→ to Lessons
│ title              │
│ content            │
│ order              │
└────────────────────┘


┌─────────────┐
│   Quizzes   │
├─────────────┤
│ id (PK)     │
│ title       │  ──┐ (1:N)
│ difficulty  │   │
│ created_at  │   │
└─────────────┘   │
                  │
                  ↓
         ┌────────────────────┐
         │ QuizQuestions      │
         ├────────────────────┤
         │ id (PK)            │
         │ quiz_id (FK)       │
         │ question           │
         │ options (JSON)     │
         │ correct_answer     │
         │ explanation        │
         └────────────────────┘
```

---

## ⚡ DATA FLOW SUMMARY

```
Frontend (React)
    ↓
    │ HTTP Request (Axios)
    ↓
FastAPI Router
    ↓
    │ Route to service
    ↓
Service Layer (Business Logic)
    ↓
    │ Query via SQLAlchemy
    ↓
Database (SQLite/PostgreSQL)
    ↓
    │ Return data
    ↓
Service Layer (Process data)
    ↓
    │ HTTP Response
    ↓
Frontend (Update UI)
    ↓
User Sees Results
```

---

## 🔐 Security Layers

```
Request → Browser CORS Check → FastAPI CORS Middleware
                                        ↓
                              Pydantic Validation
                                        ↓
                              Route Handler
                                        ↓
                              Service Logic (SQL injection prevention via ORM)
                                        ↓
                              Database (SQL execution)
                                        ↓
                              Response ← JSON serialization
```

---

## 📈 Scalability Architecture

### Development (Single Server)
```
┌─────────────────────────────────────┐
│        Development Machine          │
│ ┌─────────────────────────────────┐ │
│ │   React Dev Server (Port 5173)  │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │   FastAPI Server (Port 8000)    │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │  SQLite Database (File)         │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
  Users: 1-5
  Concurrency: Low
```

### Production (Scaled)
```
┌────────────────────────────────────────────────────┐
│              Load Balancer (Nginx)                 │
└────────────────────────────────────────────────────┘
    ↓        ↓        ↓
┌─────────┐┌─────────┐┌─────────┐
│FastAPI  ││FastAPI  ││FastAPI  │  Multiple instances
│Instance1││Instance2││Instance3│  (Auto-scaling)
└─────────┘└─────────┘└─────────┘
    ↓        ↓        ↓
┌────────────────────────────────────────────────────┐
│         PostgreSQL Database (Managed)               │
│  ├─ Primary (Read/Write)                           │
│  └─ Replica (Read-only)                            │
└────────────────────────────────────────────────────┘
    ↓
┌────────────────────────────────────────────────────┐
│  CDN for Static Assets (Frontend SPA)              │
└────────────────────────────────────────────────────┘

Users: 1000+
Concurrency: High
Response Time: <100ms
Uptime: 99.9%
```

---

**Architecture Version**: 1.0.0  
**Created**: March 7, 2026  
**Status**: Production-Ready
