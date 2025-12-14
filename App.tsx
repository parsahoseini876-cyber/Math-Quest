import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { QuizPlayer } from './components/student/QuizPlayer';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { AdminPanel } from './components/admin/AdminPanel';
import { User, UserRole, Quiz, Subject } from './types';
import { generateQuizQuestions } from './services/geminiService';
import { MOCK_TOPICS, MOCK_PHYSICS_TOPICS, INITIAL_BADGES } from './constants';
import { Play, BookOpen, Star, Shield, Loader2, Sparkles, Atom, Calculator } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject>('Math');
  
  // Mock Login Handler
  const handleLogin = (role: UserRole) => {
    setUser({
      id: '123',
      name: role === UserRole.STUDENT ? 'Alex Student' : role === UserRole.TEACHER ? 'Mrs. Johnson' : 'Principal Skinner',
      role: role,
      grade: role === UserRole.STUDENT ? 5 : undefined
    });
    setCurrentView(role === UserRole.STUDENT ? 'student-home' : role === UserRole.TEACHER ? 'dashboard' : 'admin');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    setActiveQuiz(null);
    setSelectedSubject('Math');
  };

  const startQuiz = async (grade: number, week: number, topic: string) => {
    setIsLoadingQuiz(true);
    try {
      const questions = await generateQuizQuestions(grade, topic, week, selectedSubject);
      setActiveQuiz({
        id: `quiz-${Date.now()}`,
        grade,
        week,
        topic,
        subject: selectedSubject,
        questions,
        totalPoints: 100
      });
      setCurrentView('quiz');
    } catch (err) {
      alert("Failed to generate quiz. Please check API Key.");
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const renderContent = () => {
    if (!user) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
          <div className="space-y-4 max-w-2xl animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
              Master School with <span className="text-indigo-600">AI Powers</span>
            </h1>
            <p className="text-xl text-slate-600">
              Weekly adaptive quizzes generated instantly for your school curriculum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            <button onClick={() => handleLogin(UserRole.STUDENT)} className="group bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all">
              <div className="bg-indigo-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-indigo-600 transition-colors">
                <Play className="text-indigo-600 group-hover:text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">I am a Student</h3>
              <p className="text-slate-500 mt-2 text-sm">Play quizzes, earn badges.</p>
            </button>
            <button onClick={() => handleLogin(UserRole.TEACHER)} className="group bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all">
               <div className="bg-emerald-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-emerald-600 transition-colors">
                <BookOpen className="text-emerald-600 group-hover:text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">I am a Teacher</h3>
               <p className="text-slate-500 mt-2 text-sm">Track progress, manage class.</p>
            </button>
            <button onClick={() => handleLogin(UserRole.ADMIN)} className="group bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all">
               <div className="bg-amber-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-amber-600 transition-colors">
                <Shield className="text-amber-600 group-hover:text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Admin</h3>
               <p className="text-slate-500 mt-2 text-sm">Curriculum & Settings.</p>
            </button>
          </div>
        </div>
      );
    }

    if (currentView === 'quiz' && activeQuiz) {
      return (
        <QuizPlayer 
          quiz={activeQuiz} 
          onComplete={(score) => {
            // In a real app, save score to DB here
            console.log("Quiz completed with score:", score);
          }}
          onExit={() => {
            setActiveQuiz(null);
            setCurrentView('student-home');
          }}
        />
      );
    }

    if (currentView === 'dashboard') {
      return <TeacherDashboard />;
    }

    if (currentView === 'admin') {
      return <AdminPanel />;
    }

    if (currentView === 'student-home') {
      const grade = user.grade || 5;
      const topics = selectedSubject === 'Math' ? (MOCK_TOPICS[grade] || []) : (MOCK_PHYSICS_TOPICS[grade] || []);

      if (isLoadingQuiz) {
        return (
           <div className="flex flex-col items-center justify-center h-96">
             <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
             <h3 className="text-xl font-bold text-slate-800">Generating your customized quiz...</h3>
             <p className="text-slate-500">Our AI is crafting unique questions just for you.</p>
           </div>
        )
      }

      return (
        <div className="space-y-10">
          <div className={`rounded-3xl p-8 text-white shadow-xl transition-colors duration-500 ${selectedSubject === 'Math' ? 'bg-gradient-to-r from-indigo-600 to-purple-600' : 'bg-gradient-to-r from-blue-600 to-cyan-600'}`}>
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
                <p className="text-indigo-100">Ready to boost your brain power today?</p>
              </div>
              <div className="hidden md:flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                <Sparkles className="text-yellow-300 w-5 h-5" />
                <span className="font-bold">Level 5</span>
              </div>
            </div>
          </div>

          <div>
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-indigo-600" />
                  This Week's Challenges
                </h3>
                
                {/* Subject Toggles */}
                <div className="bg-slate-200 p-1 rounded-xl flex space-x-1">
                   <button 
                     onClick={() => setSelectedSubject('Math')}
                     className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 transition-all ${selectedSubject === 'Math' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Calculator size={16} />
                     <span>Math</span>
                   </button>
                   <button 
                     onClick={() => setSelectedSubject('Physics')}
                     className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 transition-all ${selectedSubject === 'Physics' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Atom size={16} />
                     <span>Physics</span>
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {topics.map((topic, idx) => (
                 <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-xs font-bold px-2 py-1 rounded ${selectedSubject === 'Math' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}`}>Week {idx + 1}</span>
                      {idx === 0 ? <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" title="Active"></span> : null}
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{topic}</h4>
                    <p className="text-sm text-slate-500 mb-6">10 Questions • {selectedSubject === 'Physics' ? 'Real-world Scenarios' : 'Mixed Difficulty'}</p>
                    <button 
                      onClick={() => startQuiz(grade, idx + 1, topic)}
                      className={`w-full text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center space-x-2 ${selectedSubject === 'Math' ? 'bg-slate-900 hover:bg-indigo-600' : 'bg-slate-900 hover:bg-blue-600'}`}
                    >
                      <Play size={16} />
                      <span>Start {selectedSubject} Quiz</span>
                    </button>
                 </div>
               ))}
             </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <Star className="w-5 h-5 mr-2 text-yellow-500" />
              Your Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {INITIAL_BADGES.map((badge) => (
                <div key={badge.id} className={`p-4 rounded-xl border ${badge.unlocked ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-200 opacity-60'} flex flex-col items-center text-center`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${badge.unlocked ? 'bg-yellow-100 text-yellow-600' : 'bg-slate-200 text-slate-400'}`}>
                    <Star size={24} fill={badge.unlocked ? "currentColor" : "none"} />
                  </div>
                  <p className="font-bold text-sm text-slate-800">{badge.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{badge.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    
    return null;
  };

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout}
      activeTab={currentView}
      onTabChange={setCurrentView}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;