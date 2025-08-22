import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import warliArt from '@/assets/warli-art.jpg';
import madhubaniArt from '@/assets/madhubani-art.jpg';
import gondArt from '@/assets/gond-art.jpg';

const QuizPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const quizQuestions = [
    {
      image: warliArt,
      question: "Which artform is known for simple white geometric patterns on mud walls?",
      options: ["Warli Art", "Madhubani Art", "Gond Art", "Tanjore Painting"],
      correct: "Warli Art",
      explanation: "Warli art is famous for its simple geometric patterns painted in white on mud walls."
    },
    {
      image: madhubaniArt,
      question: "This colorful artform originated in which Indian state?",
      options: ["Maharashtra", "Bihar", "Tamil Nadu", "Madhya Pradesh"],
      correct: "Bihar",
      explanation: "Madhubani art originated in the Mithila region of Bihar and is known for its vibrant colors."
    },
    {
      image: gondArt,
      question: "Which artform uses dots and lines to create patterns inspired by nature?",
      options: ["Warli Art", "Tanjore Painting", "Gond Art", "Kalamkari"],
      correct: "Gond Art",
      explanation: "Gond art is characterized by the use of dots and lines to create intricate patterns inspired by nature."
    }
  ];

  useEffect(() => {
    // Show quiz popup after 30 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        // Move to next question
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Quiz completed - show final score then close
        setTimeout(() => {
          closeQuiz();
        }, 3000);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  const closeQuiz = () => {
    setIsVisible(false);
    resetQuiz();
  };

  if (!isVisible) return null;

  const currentQ = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correct;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl p-6 max-w-lg w-full shadow-[var(--shadow-cultural)]">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary">Guess the Artform!</h3>
            <p className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={closeQuiz}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Image */}
        <div className="mb-6">
          <img
            src={currentQ.image}
            alt="Art form to guess"
            className="w-full h-48 object-cover rounded-xl"
          />
        </div>

        {/* Question */}
        <h4 className="text-lg font-semibold text-foreground mb-4">
          {currentQ.question}
        </h4>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {currentQ.options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswerSelect(option)}
              disabled={showResult}
              className={`w-full p-3 text-left rounded-lg border-2 transition-all duration-300 ${
                selectedAnswer === option
                  ? showResult
                    ? option === currentQ.correct
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-red-500 bg-red-50 text-red-700'
                    : 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50 hover:bg-muted'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showResult && option === currentQ.correct && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
                {showResult && selectedAnswer === option && option !== currentQ.correct && (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Result */}
        {showResult && (
          <div className="mb-4 p-4 rounded-lg bg-muted">
            <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? 'Correct! 🎉' : 'Incorrect! 😔'}
            </p>
            <p className="text-sm text-muted-foreground">
              {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Action Button */}
        {selectedAnswer && !showResult && (
          <Button onClick={handleNextQuestion} className="btn-heritage w-full">
            {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </Button>
        )}

        {/* Score */}
        {currentQuestion === quizQuestions.length - 1 && showResult && (
          <div className="space-y-4">
            <div className="text-center p-4 bg-gradient-cultural rounded-lg">
              <p className="text-lg font-semibold text-secondary-foreground">
                Final Score: {score}/{quizQuestions.length}
              </p>
              <p className="text-sm text-secondary-foreground/80 mt-1">
                {score === quizQuestions.length ? 'Perfect! You know your folk art!' : 
                 score >= quizQuestions.length / 2 ? 'Great job! Keep learning!' : 'Keep exploring to learn more!'}
              </p>
            </div>
            <Button onClick={closeQuiz} className="btn-heritage w-full">
              Continue Exploring
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPopup;