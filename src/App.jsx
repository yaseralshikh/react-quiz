import { useState } from 'react'
import questions from './questions'

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestionData = questions[currentQuestion]

  // handle answer selection
  const handleAnswerSelect = (index) => {
    if (isAnswered || isFinished) return

    setSelectedAnswer(index)
    setIsAnswered(true)

    if (index === currentQuestionData.correctAnswer) {
      setScore((prev) => prev + 1)
    }
  }

  // handle next question
  const handleNextQuestion = () => {
    if (!isAnswered) return

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      setIsFinished(true)
    }
  }

  // restart quiz
  const handleRestartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setScore(0)
    setIsFinished(false)
  }

  const getAnswerClass = (index) => {
    if (!isAnswered) return ''
    if (index === currentQuestionData.correctAnswer) return 'correct'
    if (index === selectedAnswer) return 'incorrect'
    return ''
  }

  const hasPerfectScore = isFinished && score === questions.length

  return (
    <div>
      <div className="card-container">
        <div className="header">
          <h1>Codiarc Quiz App</h1>
          {isFinished ? (
            <div className={`score-section ${hasPerfectScore ? 'perfect-score' : ''}`}>
              <h2>
                Your Score: {score} / {questions.length}
              </h2>
              {hasPerfectScore && <p className="congrats-text">Great job! Perfect score!</p>}
              <button className="restart-btn" onClick={handleRestartQuiz}>
                Restart Quiz
              </button>
            </div>
          ) : (
            <h2>
              Question {currentQuestion + 1} of {questions.length}
            </h2>
          )}
        </div>

        {!isFinished && (
          <>
            <p>{currentQuestionData.question}</p>
            <ul className="questions">
              {currentQuestionData.options.map((option, index) => (
                <li
                  key={option}
                  className={getAnswerClass(index)}
                  onClick={() => handleAnswerSelect(index)}
                >
                  {option}
                </li>
              ))}
            </ul>
            <button
              className="submit-btn"
              onClick={handleNextQuestion}
              disabled={!isAnswered}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default App
