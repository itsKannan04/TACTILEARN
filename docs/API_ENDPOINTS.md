# Complete API Endpoint Reference

## Overview

| Category | Base Path | Total Endpoints |
|----------|-----------|-----------------|
| Voice | `/api/voice` | 4 |
| Lessons | `/api/lessons` | 10 |
| Progress | `/api/progress` | 8 |
| Quiz | `/api/quiz` | 8 |
| Teacher | `/api/teacher` | 6 |
| Recommendations | `/api/recommendations` | 4 |
| **TOTAL** | | **40+** |

---

## Voice Assistant API

### Process Text Query
```
POST /api/voice/process-text
Content-Type: application/json

Request:
{
  "query": "string (required)",
  "queryType": "study_assistant|lesson_explanation|quiz_help",
  "context": "string (optional)"
}

Response:
{
  "text": "string",
  "braille": "string",
  "audio_base64": "string",
  "interaction_id": 1
}
```

### Process Audio Query
```
POST /api/voice/process-audio
Content-Type: application/json

Request:
{
  "audio_base64": "string (required)",
  "query_type": "study_assistant|lesson_explanation|quiz_help",
  "context": "string (optional)"
}

Response:
{
  "text": "string",
  "braille": "string",
  "audio_base64": "string",
  "interaction_id": 1
}
```

### Upload Audio File
```
POST /api/voice/upload-audio
Content-Type: multipart/form-data

Parameters:
- file: File (required)
- query_type: string (optional)
- context: string (optional)

Response:
{
  "transcription": "string",
  "file_name": "string",
  "file_size": 1000
}
```

### Get Voice Interaction
```
GET /api/voice/interactions/{interaction_id}

Response:
{
  "id": 1,
  "query": "string",
  "response": "string",
  "braille": "string",
  "type": "string",
  "created_at": "2024-03-07T..."
}
```

### Test Services
```
GET /api/voice/test

Response:
{
  "status": "ok",
  "services": {
    "whisper": "loaded",
    "tts": "loaded",
    "llama": "connected",
    "braille": "ready"
  }
}
```

---

## Lessons API

### Create Lesson
```
POST /api/lessons/create
Content-Type: application/json

Request:
{
  "title": "string (required)",
  "description": "string (required)",
  "content": "string (required)",
  "subject": "string (required)",
  "difficulty_level": "beginner|intermediate|advanced",
  "duration_minutes": 30,
  "author_id": 1
}

Response:
{
  "id": 1,
  "title": "string",
  "description": "string",
  "subject": "string",
  "difficulty_level": "string",
  "duration_minutes": 30,
  "is_published": false,
  "author_name": "string",
  "created_at": "2024-03-07T..."
}
```

### List Lessons
```
GET /api/lessons?subject=Biology&difficulty=intermediate&limit=20&offset=0

Query Parameters:
- subject: string (optional)
- difficulty: string (optional)
- published_only: boolean (true by default)
- limit: integer (1-100, default: 20)
- offset: integer (default: 0)

Response: Array of Lesson objects
```

### Get Lesson
```
GET /api/lessons/{lesson_id}

Response: Lesson object with full details
```

### Update Lesson
```
PUT /api/lessons/{lesson_id}
Content-Type: application/json

Request: (all fields optional)
{
  "title": "string",
  "description": "string",
  "content": "string",
  "subject": "string",
  "difficulty_level": "string",
  "duration_minutes": 30,
  "is_published": boolean
}

Response: Updated Lesson object
```

### Delete Lesson
```
DELETE /api/lessons/{lesson_id}

Response:
{
  "message": "Lesson deleted successfully"
}
```

### Publish Lesson
```
POST /api/lessons/{lesson_id}/publish

Response:
{
  "message": "Lesson published successfully"
}
```

### Get Simplified Content
```
GET /api/lessons/{lesson_id}/simplified

Response:
{
  "lesson_id": 1,
  "title": "string",
  "simplified_content": "string"
}
```

### Get Braille Content
```
GET /api/lessons/{lesson_id}/braille

Response:
{
  "lesson_id": 1,
  "title": "string",
  "braille_content": "string"
}
```

### Get Lesson Progress
```
GET /api/lessons/{lesson_id}/progress/{user_id}

Response:
{
  "lesson_id": 1,
  "user_id": 1,
  "completion_percentage": 50.0,
  "time_spent_minutes": 10,
  "is_completed": false,
  "last_accessed": "2024-03-07T..."
}
```

---

## Progress API

### Update Progress
```
POST /api/progress/update
Content-Type: application/json

Request:
{
  "lesson_id": 1,
  "user_id": 1,
  "completion_percentage": 50.0,
  "time_spent_minutes": 10,
  "is_completed": false,
  "notes": "string (optional)"
}

Response: Progress object
```

### Get User Progress Summary
```
GET /api/progress/user/{user_id}

Response:
{
  "total_lessons": 5,
  "completed_lessons": 2,
  "in_progress_lessons": 2,
  "average_completion": 60.0,
  "total_study_time_minutes": 120,
  "recent_lessons": [Progress objects]
}
```

### Get Lesson Progress
```
GET /api/progress/user/{user_id}/lesson/{lesson_id}

Response: Progress object for that lesson
```

### Get Subject Progress
```
GET /api/progress/user/{user_id}/subject/{subject}

Response:
{
  "subject": "Biology",
  "user_id": 1,
  "total_lessons": 5,
  "completed_lessons": 2,
  "average_completion": 60.0,
  "lessons": [...]
}
```

### Get Leaderboard
```
GET /api/progress/leaderboard/{lesson_id}?limit=10

Response:
{
  "lesson_id": 1,
  "lesson_title": "string",
  "leaderboard": [
    {
      "user_id": 1,
      "full_name": "string",
      "completion_percentage": 100.0,
      "time_spent_minutes": 45,
      "rank": 1
    }
  ]
}
```

### Get User Stats
```
GET /api/progress/stats/user/{user_id}

Response:
{
  "user_id": 1,
  "full_name": "string",
  "disability_type": "string",
  "lessons_started": 5,
  "lessons_completed": 2,
  "completion_rate": 40.0,
  "total_study_time_hours": 2.5,
  "quiz_attempts": 3,
  "quizzes_passed": 2,
  "average_quiz_score": 85.0,
  "created_at": "2024-03-07T..."
}
```

### Mark Lesson Complete
```
POST /api/progress/user/{user_id}/lesson/{lesson_id}/complete

Response:
{
  "message": "Lesson marked as complete"
}
```

---

## Quiz API

### Create Quiz
```
POST /api/quiz/create
Content-Type: application/json

Request:
{
  "lesson_id": 1,
  "title": "string",
  "description": "string",
  "passing_score": 70.0,
  "questions": [
    {
      "question_text": "string",
      "question_type": "multiple_choice|short_answer|voice",
      "options": {"A": "...", "B": "..."},
      "correct_answer": "A",
      "explanation": "string",
      "points": 1.0
    }
  ]
}

Response: Quiz object with questions
```

### Get Quiz
```
GET /api/quiz/{quiz_id}

Response: Quiz object with all questions
```

### Publish Quiz
```
POST /api/quiz/{quiz_id}/publish

Response:
{
  "message": "Quiz published successfully"
}
```

### Submit Quiz
```
POST /api/quiz/submit
Content-Type: application/json

Request:
{
  "user_id": 1,
  "quiz_id": 1,
  "lesson_id": 1,
  "answers": [
    {
      "question_id": 1,
      "answer_text": "A",
      "audio_base64": "string (optional)"
    }
  ]
}

Response:
{
  "id": 1,
  "user_id": 1,
  "quiz_id": 1,
  "score": 85.0,
  "total_points": 100.0,
  "percentage": 85.0,
  "is_passed": true,
  "attempt_number": 1,
  "submitted_at": "2024-03-07T..."
}
```

### Get Quiz Result
```
GET /api/quiz/{quiz_id}/result/{user_id}?attempt_number=1

Response:
{
  "attempt_id": 1,
  "attempt_number": 1,
  "score": 85.0,
  "total_points": 100.0,
  "percentage": 85.0,
  "is_passed": true,
  "submitted_at": "2024-03-07T...",
  "answers": [...]
}
```

### Get User Quiz History
```
GET /api/quiz/user/{user_id}/history?limit=20

Response:
{
  "user_id": 1,
  "total_attempts": 5,
  "attempts": [
    {
      "attempt_id": 1,
      "quiz_id": 1,
      "score": 85.0,
      "percentage": 85.0,
      "is_passed": true,
      "submitted_at": "2024-03-07T..."
    }
  ]
}
```

### Get Lesson Quizzes
```
GET /api/quiz/lesson/{lesson_id}/quizzes?published_only=true

Response:
{
  "lesson_id": 1,
  "total_quizzes": 2,
  "quizzes": [
    {
      "id": 1,
      "title": "string",
      "total_questions": 5,
      "passing_score": 70.0,
      "is_published": true
    }
  ]
}
```

---

## Teacher API

### Upload Content
```
POST /api/teacher/upload-content
Content-Type: multipart/form-data

Query Parameters:
- teacher_id: integer (required)

Form Data:
- file: File (PDF, TXT, DOCX)

Response:
{
  "id": 1,
  "file_name": "string",
  "file_type": "pdf|txt|docx",
  "upload_status": "completed|processing|failed",
  "error_message": "string (optional)",
  "created_at": "2024-03-07T..."
}
```

### Create Lesson from Upload
```
POST /api/teacher/create-lesson-from-upload
Content-Type: application/json

Request:
{
  "content_upload_id": 1,
  "title": "string",
  "description": "string",
  "subject": "string",
  "difficulty_level": "string",
  "duration_minutes": 30
}

Response:
{
  "lesson_id": 1,
  "title": "string",
  "message": "Lesson created successfully from uploaded content"
}
```

### Get Teacher Uploads
```
GET /api/teacher/uploads/{teacher_id}?limit=20

Response:
{
  "teacher_id": 1,
  "total_uploads": 3,
  "uploads": [
    {
      "id": 1,
      "file_name": "string",
      "file_type": "string",
      "upload_status": "string",
      "created_at": "2024-03-07T...",
      "lesson_created": boolean
    }
  ]
}
```

### Get Teacher Dashboard
```
GET /api/teacher/dashboard/{teacher_id}

Response:
{
  "teacher_id": 1,
  "full_name": "string",
  "lessons_created": 5,
  "quizzes_created": 3,
  "total_students": 20,
  "lessons": [...]
}
```

### Generate Quiz from Content
```
POST /api/teacher/generate-quiz-from-content
Content-Type: application/json

Request:
{
  "content_upload_id": 1,
  "quiz_title": "string",
  "num_questions": 5
}

Response:
{
  "content_upload_id": 1,
  "quiz_title": "string",
  "num_questions": 5,
  "questions": [...],
  "message": "Questions generated..."
}
```

### Get Student Analytics
```
GET /api/teacher/student-analytics/{teacher_id}/{lesson_id}

Response:
{
  "lesson_id": 1,
  "lesson_title": "string",
  "total_students": 20,
  "students_completed": 15,
  "average_completion_percentage": 85.0,
  "total_class_study_time_hours": 45.5,
  "students": [...]
}
```

---

## Recommendations API

### Get User Recommendations
```
GET /api/recommendations/user/{user_id}?limit=5

Response:
{
  "user_id": 1,
  "user_stats": {...},
  "ai_recommendations": ["string", "string", ...],
  "lesson_suggestions": [
    {
      "lesson_id": 1,
      "title": "string",
      "subject": "string",
      "difficulty_level": "string",
      "duration_minutes": 30,
      "reason": "string",
      "match_score": 5
    }
  ],
  "generated_at": "2024-03-07T..."
}
```

### Get Similar Lessons
```
GET /api/recommendations/similar-lessons/{lesson_id}?limit=5

Response:
{
  "lesson_id": 1,
  "original_lesson": {...},
  "similar_lessons": [
    {
      "lesson_id": 2,
      "title": "string",
      "subject": "string",
      "similarity_score": 5
    }
  ]
}
```

### Generate Learning Path
```
POST /api/recommendations/learning-path/{user_id}
Content-Type: application/json

Request:
{
  "subject": "Biology",
  "difficulty_progression": boolean
}

Response:
{
  "user_id": 1,
  "subject": "Biology",
  "total_steps": 5,
  "learning_path": [
    {
      "step": 1,
      "lesson_id": 1,
      "title": "string",
      "difficulty_level": "string",
      "duration_minutes": 30,
      "description": "string",
      "completed": false
    }
  ],
  "estimated_total_time_hours": 2.5
}
```

### Get Next Lessons
```
GET /api/recommendations/next-lessons/{user_id}?limit=3

Response:
{
  "user_id": 1,
  "recent_subjects": ["Biology", "Chemistry"],
  "next_lessons": [
    {
      "lesson_id": 1,
      "title": "string",
      "subject": "string",
      "difficulty_level": "string",
      "duration_minutes": 30,
      "why_recommended": "string"
    }
  ]
}
```

---

## Health Check & Meta Endpoints

### Health Check
```
GET /health

Response:
{
  "status": "healthy",
  "service": "Multimodal Accessible Learning Platform"
}
```

### Root Endpoint
```
GET /

Response: API information and available endpoints
```

### API Root
```
GET /api

Response: List of all API paths and descriptions
```

### Services Status
```
GET /api/services/status

Response:
{
  "database": "connected",
  "services": {
    "whisper": "loaded",
    "tts": "loaded",
    "llama": "connected",
    "braille": "ready"
  }
}
```

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (invalid input) |
| 403 | Forbidden (permission denied) |
| 404 | Not Found |
| 500 | Server Error |

---

## Error Response Format

All errors follow this format:

```json
{
  "error": "Error message",
  "status_code": 404
}
```

---

## Rate Limiting

Currently not implemented. For production, add:
- 100 requests per minute per IP
- 1000 requests per hour per user
- Implement Redis-based rate limiting

---

## Pagination

Supported in list endpoints with:
- `limit`: Results per page (default: 20, max: 100)
- `offset`: Starting position (default: 0)

---

**Last Updated:** March 7, 2026
**Total Endpoints:** 40+
**Average Response Time:** <500ms
