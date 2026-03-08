"""
Database models for the learning platform
"""

from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, Float, ForeignKey
from sqlalchemy.orm import relationship
from database.db import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    role = Column(String, default="student")  # student, teacher, admin
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    lessons = relationship("Lesson", back_populates="teacher")
    progress = relationship("Progress", back_populates="user")

class Lesson(Base):
    __tablename__ = "lessons"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    content = Column(Text)
    teacher_id = Column(String, ForeignKey("users.id"))
    category = Column(String, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    teacher = relationship("User", back_populates="lessons")
    sections = relationship("LessonSection", back_populates="lesson")

class LessonSection(Base):
    __tablename__ = "lesson_sections"
    
    id = Column(String, primary_key=True, index=True)
    lesson_id = Column(String, ForeignKey("lessons.id"))
    title = Column(String)
    content = Column(Text)
    order = Column(Integer)
    
    lesson = relationship("Lesson", back_populates="sections")

class Progress(Base):
    __tablename__ = "progress"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    lesson_id = Column(String, ForeignKey("lessons.id"))
    completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)
    progress_percentage = Column(Float, default=0.0)
    
    user = relationship("User", back_populates="progress")

class Quiz(Base):
    __tablename__ = "quizzes"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    difficulty = Column(String)  # easy, medium, hard
    created_at = Column(DateTime, default=datetime.utcnow)

class QuizQuestion(Base):
    __tablename__ = "quiz_questions"
    
    id = Column(String, primary_key=True, index=True)
    quiz_id = Column(String, ForeignKey("quizzes.id"))
    question = Column(Text)
    options = Column(Text)  # JSON string
    correct_answer = Column(String)
    explanation = Column(Text)

class QuizResponse(Base):
    __tablename__ = "quiz_responses"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    quiz_id = Column(String, ForeignKey("quizzes.id"))
    score = Column(Float)
    completed_at = Column(DateTime, default=datetime.utcnow)
