import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveProgress, loadProgress, clearProgress } from '../utils/storage';

function decodeHtml(str) {
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
}

function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const user = localStorage.getItem('user') || 'Guest';

  useEffect(() => {
    const saved = loadProgress();
    if (saved && saved.questions && saved.questions.length > 0) {
      const resume = window.confirm('Ada kuis yang belum selesai. Lanjutkan?');
      if (resume) {
        setQuestions(saved.questions);
        setCurrentIdx(saved.currentIdx);
        setScore(saved.score);
        setTimeLeft(saved.timeLeft);
        setLoading(false);
        return;
      }
    }

    fetch('https://opentdb.com/api.php?amount=10&type=multiple')
      .then(res => res.json())
      .then(data => {
        const formatted = data.results.map(q => ({
          question: decodeHtml(q.question),
          correct: decodeHtml(q.correct_answer),
          options: [...q.incorrect_answers, q.correct_answer]
            .map(ans => decodeHtml(ans))
            .sort(() => Math.random() - 0.5)
        }));
        setQuestions(formatted);
        saveProgress({ user, questions: formatted, currentIdx: 0, score: 0, timeLeft: 300 });
        setLoading(false);
      })
      .catch(err => {
        console.error('Gagal fetch soal:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && questions.length > 0 && !isFinished) {
      const timer = setTimeout(() => {
        const newTime = timeLeft - 1;
        setTimeLeft(newTime);
        saveProgress({ user, questions, currentIdx, score, timeLeft: newTime });
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && questions.length > 0 && !isFinished) {
      setIsFinished(true);
      clearProgress();
    }
  }, [timeLeft, isFinished, questions, currentIdx, score, user]);

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === questions[currentIdx].correct;
    const newScore = isCorrect ? score + 1 : score;
    const nextIdx = currentIdx + 1;

    if (nextIdx < questions.length) {
      setCurrentIdx(nextIdx);
      setScore(newScore);
      saveProgress({ user, questions, currentIdx: nextIdx, score: newScore, timeLeft });
    } else {
      setIsFinished(true);
      clearProgress();
    }
  };

  useEffect(() => {
    if (isFinished && questions.length > 0) {
      const finalAnswered = timeLeft === 0 ? currentIdx : questions.length;
      navigate('/result', { state: { score, total: questions.length, answered: finalAnswered } });
    }
  }, [isFinished, questions, score, currentIdx, timeLeft, navigate]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader">
          <div className="spinner"></div>
          <p style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Loading soal...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '1.3rem' }}>Yah, gagal load soal. Coba refresh ya! 🔄</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const progress = ((currentIdx) / questions.length) * 100;
  const isWarning = timeLeft <= 30;

  return (
    <div className="container">
      <div className="card">
        <div className="timer-bar">
          <div className="progress-info">
            Soal {currentIdx + 1}/{questions.length}
          </div>
          <div className={`timer ${isWarning ? 'warning' : ''}`}>
            ⏱ {minutes}:{seconds}
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <h2 className="question">{currentQ.question}</h2>

        <div className="options">
          {currentQ.options.map((opt, idx) => (
            <button
              key={idx}
              className="btn-option"
              onClick={() => handleAnswer(opt)}
            >
              {String.fromCharCode(65 + idx)}. {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
