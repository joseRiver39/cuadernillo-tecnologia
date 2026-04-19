import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export default function MicroQuiz({ questions, onComplete, darkMode, title = 'Quiz de Repaso' }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;
  const score = answers.filter((answer) => answer.isCorrect).length;
  const percentage = Math.round((score / questions.length) * 100);
  const currentProgress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSelectAnswer = (index) => {
    if (!showFeedback) {
      setSelectedAnswer(index);
      setShowFeedback(true);
    }
  };

  const handleNextQuestion = () => {
    const newAnswers = [
      ...answers,
      {
        questionIndex: currentQuestion,
        selected: selectedAnswer,
        isCorrect: selectedAnswer === question.correctAnswer,
      },
    ];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsComplete(true);
      if (onComplete) {
        onComplete(newAnswers);
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowFeedback(false);
    setIsComplete(false);
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`p-8 rounded-3xl text-center space-y-6 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-800/50 to-slate-800 border border-slate-700/50'
            : 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200'
        }`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          {percentage >= 80 ? (
            <CheckCircle size={64} className="mx-auto text-emerald-500" />
          ) : percentage >= 60 ? (
            <CheckCircle size={64} className="mx-auto text-blue-500" />
          ) : (
            <XCircle size={64} className="mx-auto text-amber-500" />
          )}
        </motion.div>

        <div className="space-y-2">
          <h3 className={`text-2xl font-bold ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {percentage >= 80 ? '¡Excelente!' : percentage >= 60 ? 'Muy bien' : 'Sigue practicando'}
          </h3>
          <p className={`text-lg font-bold ${
            darkMode ? 'text-blue-400' : 'text-blue-600'
          }`}>
            {score} de {questions.length} respuestas correctas ({percentage}%)
          </p>
        </div>

        {/* Feedback Message */}
        <p className={`text-sm leading-relaxed ${
          darkMode ? 'text-slate-400' : 'text-slate-600'
        }`}>
          {percentage >= 80
            ? '¡Has demostrado un dominio excelente del tema! Continúa con la siguiente sección.'
            : percentage >= 60
              ? 'Tienes una buena comprensión del tema. Revisa los puntos que fallaste antes de continuar.'
              : 'Te recomendamos revisar la sección anterior antes de continuar.'}
        </p>

        {/* Restart Button */}
        <motion.button
          onClick={handleRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode
              ? 'bg-slate-700 text-white hover:bg-slate-600'
              : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
          }`}
        >
          <RotateCcw size={16} />
          Reintentar Quiz
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: '#ffffff',
        borderRadius: '12px',
        border: '1px solid rgba(0,0,0,0.08)',
        padding: '24px',
        margin: '0 auto',
        maxWidth: '760px'
      }}
    >
      {/* Header - Pregunta N de N + Porcentaje */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
        <span style={{ fontSize: '12px', color: '#8539a3', fontWeight: '500' }}>
          Pregunta {currentQuestion + 1} de {questions.length}
        </span>
        <span style={{ fontSize: '11px', color: '#aaa' }}>
          {Math.round(currentProgress)}%
        </span>
      </div>

      {/* Progress Bar - height 4px, border-radius 2px, background #eee, fill #7F77DD */}
      <div
        style={{
          height: '4px',
          borderRadius: '2px',
          background: '#eee',
          overflow: 'hidden',
          marginBottom: '16px'
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: '#7F77DD',
            width: `${currentProgress}%`
          }}
          initial={{ width: 0 }}
          animate={{ width: `${currentProgress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Título "Quiz – Introducción" */}
      <h3
        style={{
          fontSize: '20px',
          fontWeight: '700',
          color: '#1e293b',
          marginBottom: '16px',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        {title}
      </h3>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{ marginBottom: '24px' }}
        >
          {/* Pregunta */}
          <p
            style={{
              fontSize: '15px',
              lineHeight: '1.65',
              color: '#0050d5',
              marginBottom: '20px'
            }}
          >
            {question.question}
          </p>

          {/* Opciones (radio buttons) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isAnswerCorrect = index === question.correctAnswer;
              const showCorrect = showFeedback && isAnswerCorrect;
              const showIncorrect = showFeedback && isSelected && !isAnswerCorrect;

              return (
                <motion.button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showFeedback}
                  whileHover={!showFeedback ? { scale: 1.02 } : {}}
                  whileTap={!showFeedback ? { scale: 0.98 } : {}}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: isSelected || showCorrect || showIncorrect
                      ? `1px solid ${isSelected || showCorrect ? '#7F77DD' : '#d32f2f'}`
                      : '1px solid rgba(0,0,0,0.1)',
                    background: isSelected || showCorrect || showIncorrect
                      ? '#F8F7FF'
                      : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: showFeedback ? 'not-allowed' : 'pointer',
                    transition: 'border-color 0.15s ease, background-color 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!showFeedback && !isSelected) {
                      e.currentTarget.style.background = '#F8F7FF';
                      e.currentTarget.style.borderColor = '#AFA9EC';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!showFeedback && !isSelected) {
                      e.currentTarget.style.background = '#ffffff';
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';
                    }
                  }}
                >
                  {/* Radio Button */}
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: `2px solid ${isSelected || showCorrect ? '#7F77DD' : 'rgba(0,0,0,0.1)'}`,
                      background: isSelected || showCorrect ? '#7F77DD' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'border-color 0.15s, background 0.15s'
                    }}
                  >
                    {(isSelected || showCorrect) && (
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'white'
                        }}
                      />
                    )}
                  </div>

                  {/* Texto opción */}
                  <span
                    style={{
                      fontSize: '14px',
                      color: isSelected || showCorrect ? '#3C3489' : '#1e293b',
                      fontWeight: isSelected || showCorrect ? '500' : '400'
                    }}
                  >
                    {option}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          {showFeedback && question.explanation && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                borderRadius: '8px',
                background: isCorrect ? '#E8F5E9' : '#FFEBEE',
                borderLeft: `4px solid ${isCorrect ? '#4CAF50' : '#F44336'}`,
                fontSize: '13px',
                lineHeight: '1.6',
                color: isCorrect ? '#2E7D32' : '#C62828'
              }}
            >
              <p style={{ fontWeight: '500', marginBottom: '4px' }}>
                {isCorrect ? '✓ Correcto' : '✗ Incorrecto'}
              </p>
              <p>{question.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Next Button */}
      {showFeedback && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleNextQuestion}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            width: '100%',
            padding: '12px 24px',
            marginTop: '24px',
            borderRadius: '20px',
            border: 'none',
            fontWeight: '600',
            fontSize: '14px',
            color: 'white',
            background: 'linear-gradient(135deg, #0050d5 0%, #8539a3 100%)',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
        </motion.button>
      )}
    </motion.div>
  );
}
