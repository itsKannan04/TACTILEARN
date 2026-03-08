# Frontend Integration Guide

This guide explains how to integrate the React frontend with the backend API.

## API Configuration

### 1. Set API Base URL

Create an API service file in your React frontend:

**File: `src/services/api.js`**

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Voice API
export const voiceAPI = {
  processTextQuery: (query, queryType = 'study_assistant', context = null) =>
    apiClient.post('/voice/process-text', { query, query_type: queryType, context }),
  
  processAudioQuery: (audioBase64, queryType = 'study_assistant') =>
    apiClient.post('/voice/process-audio', { audio_base64: audioBase64, query_type: queryType }),
  
  uploadAudio: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/voice/upload-audio', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  testServices: () => apiClient.get('/voice/test'),
};

// Lessons API
export const lessonsAPI = {
  create: (lessonData) => apiClient.post('/lessons/create', lessonData),
  
  list: (subject = null, difficulty = null, limit = 20, offset = 0) =>
    apiClient.get('/lessons', { params: { subject, difficulty, limit, offset } }),
  
  get: (lessonId) => apiClient.get(`/lessons/${lessonId}`),
  
  update: (lessonId, updateData) => apiClient.put(`/lessons/${lessonId}`, updateData),
  
  delete: (lessonId) => apiClient.delete(`/lessons/${lessonId}`),
  
  publish: (lessonId) => apiClient.post(`/lessons/${lessonId}/publish`),
  
  getSimplified: (lessonId) => apiClient.get(`/lessons/${lessonId}/simplified`),
  
  getBraille: (lessonId) => apiClient.get(`/lessons/${lessonId}/braille`),
  
  getProgress: (lessonId, userId) => apiClient.get(`/lessons/${lessonId}/progress/${userId}`),
};

// Progress API
export const progressAPI = {
  update: (progressData) => apiClient.post('/progress/update', progressData),
  
  getUserSummary: (userId) => apiClient.get(`/progress/user/${userId}`),
  
  getLessonProgress: (userId, lessonId) => 
    apiClient.get(`/progress/user/${userId}/lesson/${lessonId}`),
  
  getSubjectProgress: (userId, subject) => 
    apiClient.get(`/progress/user/${userId}/subject/${subject}`),
  
  getLeaderboard: (lessonId, limit = 10) => 
    apiClient.get(`/progress/leaderboard/${lessonId}`, { params: { limit } }),
  
  getUserStats: (userId) => apiClient.get(`/progress/stats/user/${userId}`),
  
  markComplete: (userId, lessonId) => 
    apiClient.post(`/progress/user/${userId}/lesson/${lessonId}/complete`),
};

// Quiz API
export const quizAPI = {
  create: (quizData) => apiClient.post('/quiz/create', quizData),
  
  get: (quizId) => apiClient.get(`/quiz/${quizId}`),
  
  publish: (quizId) => apiClient.post(`/quiz/${quizId}/publish`),
  
  submit: (submissionData) => apiClient.post('/quiz/submit', submissionData),
  
  getResult: (quizId, userId, attemptNumber = null) =>
    apiClient.get(`/quiz/${quizId}/result/${userId}`, { params: { attempt_number: attemptNumber } }),
  
  getUserHistory: (userId, limit = 20) => 
    apiClient.get(`/quiz/user/${userId}/history`, { params: { limit } }),
  
  getLessonQuizzes: (lessonId, publishedOnly = true) =>
    apiClient.get(`/quiz/lesson/${lessonId}/quizzes`, { params: { published_only: publishedOnly } }),
};

// Teacher API
export const teacherAPI = {
  uploadContent: (teacherId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('teacher_id', teacherId);
    return apiClient.post('/teacher/upload-content', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  createLessonFromUpload: (lessonData) => 
    apiClient.post('/teacher/create-lesson-from-upload', lessonData),
  
  getUploads: (teacherId, limit = 20) =>
    apiClient.get(`/teacher/uploads/${teacherId}`, { params: { limit } }),
  
  getDashboard: (teacherId) => apiClient.get(`/teacher/dashboard/${teacherId}`),
  
  generateQuiz: (contentUploadId, quizTitle, numQuestions = 5) =>
    apiClient.post('/teacher/generate-quiz-from-content', {
      content_upload_id: contentUploadId,
      quiz_title: quizTitle,
      num_questions: numQuestions
    }),
  
  getStudentAnalytics: (teacherId, lessonId) =>
    apiClient.get(`/teacher/student-analytics/${teacherId}/${lessonId}`),
};

// Recommendations API
export const recommendationsAPI = {
  getForUser: (userId, limit = 5) =>
    apiClient.get(`/recommendations/user/${userId}`, { params: { limit } }),
  
  getSimilarLessons: (lessonId, limit = 5) =>
    apiClient.get(`/recommendations/similar-lessons/${lessonId}`, { params: { limit } }),
  
  generateLearningPath: (userId, subject, progressionEnabled = true) =>
    apiClient.post(`/recommendations/learning-path/${userId}`, {
      subject,
      difficulty_progression: progressionEnabled
    }),
  
  getNextLessons: (userId, limit = 3) =>
    apiClient.get(`/recommendations/next-lessons/${userId}`, { params: { limit } }),
};

export default apiClient;
```

### 2. Environment Configuration

**File: `.env`**

```
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_DEBUG=true
```

**File: `.env.production`**

```
REACT_APP_API_URL=https://your-api-domain.com/api
REACT_APP_DEBUG=false
```

## Component Examples

### Voice Assistant Component

```javascript
// src/components/VoiceAssistant.jsx
import React, { useState } from 'react';
import { voiceAPI } from '../services/api';

export default function VoiceAssistant() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await voiceAPI.processTextQuery(query, 'study_assistant');
      setResponse(result.data);
      console.log('Response:', result.data);
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const playAudio = (audioBase64) => {
    if (!audioBase64) return;
    const audio = new Audio(`data:audio/wav;base64,${audioBase64}`);
    audio.play();
  };

  return (
    <div className="voice-assistant">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a question..."
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Ask'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {response && (
        <div className="response">
          <h3>Answer:</h3>
          <p>{response.text}</p>
          
          {response.audio_base64 && (
            <button onClick={() => playAudio(response.audio_base64)}>
              🔊 Play Audio
            </button>
          )}

          {response.braille && (
            <div className="braille">
              <h4>Braille:</h4>
              <p>{response.braille}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

### Lessons Component

```javascript
// src/components/LessonViewer.jsx
import React, { useEffect, useState } from 'react';
import { lessonsAPI, progressAPI } from '../services/api';

export default function LessonViewer({ lessonId, userId }) {
  const [lesson, setLesson] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSimplified, setShowSimplified] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const lessonData = await lessonsAPI.get(lessonId);
        setLesson(lessonData.data);

        const progressData = await progressAPI.getLessonProgress(userId, lessonId);
        setProgress(progressData.data);
      } catch (err) {
        console.error('Error loading lesson:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [lessonId, userId]);

  const handleComplete = async () => {
    try {
      await progressAPI.markComplete(userId, lessonId);
      setProgress(prev => ({ ...prev, is_completed: true }));
    } catch (err) {
      console.error('Error marking complete:', err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!lesson) return <div>Lesson not found</div>;

  const content = showSimplified ? lesson.simplified_content : lesson.content;

  return (
    <div className="lesson-viewer">
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>

      <div className="controls">
        <button onClick={() => setShowSimplified(!showSimplified)}>
          {showSimplified ? 'Show Original' : 'Show Simplified'}
        </button>
        {!progress?.is_completed && (
          <button onClick={handleComplete} className="complete-btn">
            Mark as Complete
          </button>
        )}
      </div>

      <div className="content">
        {content}
      </div>

      {progress && (
        <div className="progress-info">
          <p>Progress: {progress.completion_percentage}%</p>
          <p>Time spent: {progress.time_spent_minutes} minutes</p>
        </div>
      )}
    </div>
  );
}
```

### Quiz Component

```javascript
// src/components/QuizCard.jsx
import React, { useState, useEffect } from 'react';
import { quizAPI } from '../services/api';

export default function QuizCard({ quizId, userId, lessonId }) {
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const quizData = await quizAPI.get(quizId);
        setQuiz(quizData.data);
      } catch (err) {
        console.error('Error loading quiz:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const submission = {
        user_id: userId,
        quiz_id: quizId,
        lesson_id: lessonId,
        answers: Object.entries(answers).map(([questionId, answer]) => ({
          question_id: parseInt(questionId),
          answer_text: answer
        }))
      };

      const response = await quizAPI.submit(submission);
      setResult(response.data);
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading quiz...</div>;
  if (!quiz) return <div>Quiz not found</div>;

  if (submitted && result) {
    return (
      <div className="quiz-result">
        <h2>Quiz Complete!</h2>
        <p>Score: {result.percentage.toFixed(2)}%</p>
        <p>Result: {result.is_passed ? 'PASSED' : 'FAILED'}</p>
        <p>Points: {result.score}/{result.total_points}</p>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const questionsTotal = quiz.questions.length;

  return (
    <div className="quiz-container">
      <h2>{quiz.title}</h2>
      <p>Question {currentQuestionIndex + 1} of {questionsTotal}</p>

      <div className="question">
        <h3>{currentQuestion.question_text}</h3>

        {currentQuestion.question_type === 'multiple_choice' && (
          <div className="options">
            {Object.entries(currentQuestion.options || {}).map(([key, value]) => (
              <label key={key}>
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={key}
                  checked={answers[currentQuestion.id] === key}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                />
                {value}
              </label>
            ))}
          </div>
        )}

        {currentQuestion.question_type === 'short_answer' && (
          <textarea
            value={answers[currentQuestion.id] || ''}
            onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
            placeholder="Your answer..."
          />
        )}
      </div>

      <div className="navigation">
        {currentQuestionIndex > 0 && (
          <button onClick={() => setCurrentQuestionIndex(prev => prev - 1)}>
            ← Previous
          </button>
        )}

        {currentQuestionIndex < questionsTotal - 1 ? (
          <button onClick={() => setCurrentQuestionIndex(prev => prev + 1)}>
            Next →
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={loading}>
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
```

### Recommendations Component

```javascript
// src/components/RecommendedLessons.jsx
import React, { useEffect, useState } from 'react';
import { recommendationsAPI } from '../services/api';

export default function RecommendedLessons({ userId }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await recommendationsAPI.getForUser(userId);
        setRecommendations(data.data);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [userId]);

  if (loading) return <div>Loading recommendations...</div>;
  if (!recommendations) return <div>No recommendations available</div>;

  return (
    <div className="recommendations">
      <h2>Recommended for You</h2>

      <div className="lessons-grid">
        {recommendations.lesson_suggestions?.map(lesson => (
          <div key={lesson.lesson_id} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>Subject: {lesson.subject}</p>
            <p>Difficulty: {lesson.difficulty_level}</p>
            <p>Duration: {lesson.duration_minutes} minutes</p>
            <p>{lesson.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Teacher Dashboard Component

```javascript
// src/components/TeacherDashboard.jsx
import React, { useEffect, useState } from 'react';
import { teacherAPI } from '../services/api';

export default function TeacherDashboard({ teacherId }) {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await teacherAPI.getDashboard(teacherId);
        setDashboard(data.data);
      } catch (err) {
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [teacherId]);

  if (loading) return <div>Loading dashboard...</div>;
  if (!dashboard) return <div>No data available</div>;

  return (
    <div className="teacher-dashboard">
      <h1>Teacher Dashboard</h1>

      <div className="stats">
        <div className="stat-card">
          <h3>{dashboard.lessons_created}</h3>
          <p>Lessons Created</p>
        </div>
        <div className="stat-card">
          <h3>{dashboard.total_students}</h3>
          <p>Total Students</p>
        </div>
        <div className="stat-card">
          <h3>{dashboard.quizzes_created}</h3>
          <p>Quizzes Created</p>
        </div>
      </div>

      <div className="lessons">
        <h2>Your Lessons</h2>
        {dashboard.lessons?.map(lesson => (
          <div key={lesson.id} className="lesson-item">
            <h3>{lesson.title}</h3>
            <p>Subject: {lesson.subject}</p>
            <p>Students Engaged: {lesson.students_engaged}</p>
            <p>Status: {lesson.is_published ? 'Published' : 'Draft'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Error Handling

```javascript
// src/utils/errorHandler.js
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const message = error.response.data?.error || error.response.statusText;
    
    return {
      status,
      message,
      details: error.response.data
    };
  } else if (error.request) {
    // Request made but no response
    return {
      status: 0,
      message: 'No response from server',
      details: error.request
    };
  } else {
    // Error in request setup
    return {
      status: 0,
      message: error.message,
      details: error
    };
  }
};
```

## Installation Checklist

- [ ] Backend running on `http://localhost:8000`
- [ ] `.env` file configured with API URL
- [ ] `src/services/api.js` created with all API endpoints
- [ ] Components using API services imported
- [ ] Error handling implemented
- [ ] CORS configured correctly
- [ ] Audio playback tested
- [ ] File uploads tested
- [ ] Real-time updates working

## Testing

```bash
# Test backend health
curl http://localhost:8000/health

# Test API docs
open http://localhost:8000/docs

# Test voice API
curl -X POST http://localhost:8000/api/voice/process-text \
  -H "Content-Type: application/json" \
  -d '{"query": "What is photosynthesis?"}'

# Test lessons API
curl http://localhost:8000/api/lessons
```

## Performance Tips

1. **Cache API Responses**: Use React Query or SWR for caching
2. **Lazy Load Images**: Load lesson images only when needed
3. **Debounce Searches**: Limit API calls during typing
4. **Optimize Audio**: Compress audio files before sending
5. **Pagination**: Load lessons in batches

## Troubleshooting

### CORS Errors

Ensure backend has correct CORS origins in `.env`:
```
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 404 Errors

Verify API base URL matches backend running URL and check API endpoint paths.

### Audio Not Playing

Check browser audio permissions and audio format compatibility.

### Slow API Responses

Check if Ollama/Whisper models are cached locally or need download.
