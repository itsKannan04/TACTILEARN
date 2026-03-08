import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, BookOpen, ClipboardList, Accessibility, Users, Keyboard, Bot, ChevronRight, Play, Star } from 'lucide-react'

const features = [
  {
    icon: Mic,
    title: 'Voice Learning',
    description: 'Interact with lessons using voice commands.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Accessibility,
    title: 'Braille Output',
    description: 'Content can be converted to braille for visually impaired learners.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Keyboard,
    title: 'Keyboard Navigation',
    description: 'Fully accessible using keyboard controls.',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    description: 'Navigate and learn using intelligent voice assistance.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
]

const modules = [
  {
    to: '/voice',
    title: 'Voice Assistant',
    description: 'Interactive voice-powered learning experience',
    icon: Mic,
    color: 'text-blue-600',
  },
  {
    to: '/lessons',
    title: 'Lessons',
    description: 'Structured learning content and materials',
    icon: BookOpen,
    color: 'text-purple-600',
  },
  {
    to: '/quiz',
    title: 'Quiz',
    description: 'Test your knowledge with adaptive assessments',
    icon: ClipboardList,
    color: 'text-green-600',
  },
]

const courses = [
  {
    title: 'Cloud101',
    description: 'Introduction to cloud computing fundamentals',
    progress: 75,
    enrolled: true,
  },
  {
    title: 'Generative AI Basics',
    description: 'Understanding AI and machine learning concepts',
    progress: 30,
    enrolled: true,
  },
  {
    title: 'Introduction to Accessibility',
    description: 'Building inclusive digital experiences',
    progress: 0,
    enrolled: false,
  },
]

const accessibilityFeatures = [
  'Screen Reader Support',
  'Braille Conversion',
  'Voice Navigation',
  'Keyboard Accessibility',
  'High Contrast UI',
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Learn Smarter. <br />
                <span className="text-blue-600">Accessible Education</span> for Everyone.
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A multimodal learning platform designed for inclusive education using voice interaction, braille support, and keyboard navigation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => navigate('/voice')} className="btn-primary">
                  Start Learning
                </button>
                <button onClick={() => navigate('/lessons')} className="btn-secondary">
                  Explore Lessons
                </button>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="animate-fade-in-delay">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Welcome to MALP</h3>
                        <p className="text-sm text-gray-600">Your learning journey starts here</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mic className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-700">Voice-powered learning</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Accessibility className="w-5 h-5 text-purple-600" />
                        <span className="text-sm text-gray-700">Fully accessible</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Bot className="w-5 h-5 text-green-600" />
                        <span className="text-sm text-gray-700">AI assistance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Inclusive Learning
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge technology with accessibility standards to create the best learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center">
                <div className={`w-16 h-16 ${feature.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Modules Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Learning Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access all your learning tools and resources in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center`}>
                    <module.icon className={`w-6 h-6 ${module.color}`} />
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{module.title}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <button
                  onClick={() => navigate(module.to)}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
                >
                  Open <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Accessibility First Learning
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every feature is designed with accessibility in mind, ensuring education is available to everyone.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {accessibilityFeatures.map((feature, index) => (
              <div key={index} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Start your learning journey with our most popular courses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{course.title}</h3>
                  {course.enrolled && (
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">Enrolled</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600 mb-4">{course.description}</p>
                {course.enrolled && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                <button
                  className={`w-full ${course.enrolled ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => navigate('/lessons')}
                >
                  {course.enrolled ? 'Continue' : 'Start Course'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="text-xl font-bold text-gray-900">MALP</span>
              </div>
              <p className="text-gray-600">
                Multimodal Accessible Learning Platform for inclusive education.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">About</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Our Mission</a></li>
                <li><a href="#" className="hover:text-blue-600">Team</a></li>
                <li><a href="#" className="hover:text-blue-600">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Courses</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Browse All</a></li>
                <li><a href="#" className="hover:text-blue-600">New Releases</a></li>
                <li><a href="#" className="hover:text-blue-600">Popular</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Accessibility Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
                <li><a href="#" className="hover:text-blue-600">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
            <p>&copy; 2024 MALP. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}