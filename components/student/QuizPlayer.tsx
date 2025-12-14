import React, { useState, useEffect } from 'react';
import { Quiz, Question } from '../../types';
import { generatePhysicsImage } from '../../services/geminiService';
import { CheckCircle, XCircle, Trophy, ArrowRight, AlertCircle, Loader2, Image as ImageIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizPlayerProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
  onExit: () => void;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({ quiz, onComplete, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [streak, setStreak] = useState(0);
  
  // Image State
  const [currentImageSrc, setCurrentImageSrc] = useState<string | null>(null);
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  const currentQuestion: Question = quiz.questions[currentIndex];
  const progress = ((currentIndex) / quiz.questions.length) * 100;

  useEffect(() => {
    let isMounted = true;

    const fetchImage = async () => {
      if (currentQuestion.imageQuery) {
        setIsLoadingImage(true);
        // Reset to null so we don't show previous image while loading
        setCurrentImageSrc(null);
        
        try {
          // Use the Gemini service to generate the image
          const generatedSrc = await generatePhysicsImage(currentQuestion.imageQuery);
          if (isMounted) {
            setCurrentImageSrc(generatedSrc);
          }
        } catch (e) {
          console.error("Failed to load image");
        } finally {
          if (isMounted) {
            setIsLoadingImage(false);
          }
        }
      } else {
        setCurrentImageSrc(null);
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
    };
  }, [currentQuestion.id, currentQuestion.imageQuery]);

  useEffect(() => {
    if (isFinished) {
      // Trigger confetti on finish
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#6366f1', '#fbbf24']
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#6366f1', '#fbbf24']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isFinished]);

  const handleOptionSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 10); // 10 points per question
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
      onComplete(score + (selectedOption === currentQuestion.correctIndex ? 10 : 0));
    }
  };

  if (isFinished) {
    const percentage = Math.round((score / (quiz.questions.length * 10)) * 100);
    
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden text-center p-10 animate-fade-in-up">
        <div className="mb-6 flex justify-center">
          <div className="bg-yellow-100 p-6 rounded-full">
            <Trophy className="w-16 h-16 text-yellow-600" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Completed!</h2>
        <p className="text-slate-500 mb-8">Great job on the {quiz.topic} quiz.</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-indigo-50 p-4 rounded-xl">
            <p className="text-sm text-indigo-600 font-semibold uppercase">Total Score</p>
            <p className="text-3xl font-bold text-indigo-900">{score} pts</p>
          </div>
          <div className="bg-emerald-50 p-4 rounded-xl">
            <p className="text-sm text-emerald-600 font-semibold uppercase">Accuracy</p>
            <p className="text-3xl font-bold text-emerald-900">{percentage}%</p>
          </div>
        </div>

        <button 
          onClick={onExit}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-105"
        >
          Back to Hub
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>Question {currentIndex + 1} of {quiz.questions.length}</span>
          <span className="flex items-center text-orange-500">
             {streak > 1 && <span className="mr-2">🔥 {streak} Streak!</span>}
             Score: {score}
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden min-h-[400px] flex flex-col">
        {/* Physics Image Header */}
        {currentQuestion.imageQuery && (
          <div className="w-full h-56 bg-slate-50 relative overflow-hidden border-b border-slate-100 group flex items-center justify-center">
             {isLoadingImage ? (
                <div className="flex flex-col items-center justify-center text-indigo-400">
                  <Loader2 className="w-8 h-8 animate-spin mb-2" />
                  <span className="text-xs font-medium uppercase tracking-wider">Drawing...</span>
                </div>
             ) : currentImageSrc ? (
               <img 
                 src={currentImageSrc} 
                 alt={currentQuestion.imageQuery}
                 className="w-full h-full object-contain bg-white transition-opacity duration-500"
               />
             ) : (
                // Fallback if generation fails or takes too long (use the placeholder temporarily)
                <img 
                  src={`https://placehold.co/800x400/e0e7ff/4338ca?text=${encodeURIComponent(currentQuestion.imageQuery)}`} 
                  alt="Placeholder"
                  className="w-full h-full object-cover opacity-50"
                />
             )}
             
             <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-indigo-800 flex items-center shadow-sm">
               <ImageIcon size={14} className="mr-1" />
               Visual Context
             </div>
          </div>
        )}

        <div className="p-8 flex-grow">
          <div className="flex justify-between items-start mb-6">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
              ${currentQuestion.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
                currentQuestion.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                'bg-red-100 text-red-700'}`}>
              {currentQuestion.difficulty}
            </span>
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-relaxed">
            {currentQuestion.text}
          </h3>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              let btnClass = "border-slate-200 hover:border-indigo-400 hover:bg-slate-50 text-slate-700";
              if (showFeedback) {
                if (idx === currentQuestion.correctIndex) {
                  btnClass = "border-green-500 bg-green-50 text-green-700 ring-1 ring-green-500";
                } else if (idx === selectedOption) {
                  btnClass = "border-red-300 bg-red-50 text-red-700";
                } else {
                  btnClass = "opacity-50 border-slate-200 text-slate-500";
                }
              } else if (selectedOption === idx) {
                btnClass = "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 text-indigo-900";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${btnClass}`}
                >
                  <span className="font-medium">{option}</span>
                  {showFeedback && idx === currentQuestion.correctIndex && <CheckCircle className="w-5 h-5 text-green-600" />}
                  {showFeedback && idx === selectedOption && idx !== currentQuestion.correctIndex && <XCircle className="w-5 h-5 text-red-500" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer / Feedback Area */}
        <div className="bg-slate-50 p-6 border-t border-slate-100">
          {!showFeedback ? (
            <div className="flex justify-end">
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-bold transition-all
                  ${selectedOption === null 
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5'}`}
              >
                <span>Check Answer</span>
              </button>
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className={`mb-4 p-4 rounded-lg flex items-start space-x-3 ${selectedOption === currentQuestion.correctIndex ? 'bg-green-100' : 'bg-red-50'}`}>
                <AlertCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${selectedOption === currentQuestion.correctIndex ? 'text-green-700' : 'text-red-600'}`} />
                <div>
                  <p className={`font-bold ${selectedOption === currentQuestion.correctIndex ? 'text-green-800' : 'text-red-800'}`}>
                    {selectedOption === currentQuestion.correctIndex ? 'Correct!' : 'Incorrect'}
                  </p>
                  <p className="text-sm text-slate-700 mt-1">{currentQuestion.explanation}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <span>{currentIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};