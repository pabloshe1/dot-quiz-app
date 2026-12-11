import { useLocation, useNavigate } from 'react-router-dom';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total, answered } = location.state || { score: 0, total: 0, answered: 0 };
  const wrong = answered - score;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const isWin = percentage >= 70;

  return (
    <div className="container" style={{ maxWidth: '500px' }}>
      <div className="card">
        <h1 className="result-title" style={{
          background: isWin ? 'var(--comic-green)' : 'var(--comic-red)',
          color: isWin ? '#1a1a1a' : 'white',
          transform: isWin ? 'rotate(-2deg)' : 'rotate(2deg)'
        }}>
          {isWin ? 'YOU WIN! 🎉' : 'YOU LOST! 😅'}
        </h1>

        <div className="result-stats">
          <div className="stat total">
            <div className="label">Total</div>
            <div className="value">{total}</div>
          </div>
          <div className="stat">
            <div className="label">Dijawab</div>
            <div className="value">{answered}</div>
          </div>
          <div className="stat correct">
            <div className="label">Benar</div>
            <div className="value">{score}</div>
          </div>
          <div className="stat wrong">
            <div className="label">Salah</div>
            <div className="value">{wrong}</div>
          </div>
        </div>

        <div style={{
          background: 'var(--comic-yellow)',
          padding: '1.5rem',
          borderRadius: '15px',
          border: 'var(--border-thick)',
          textAlign: 'center',
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-offset)',
          transform: 'rotate(-1deg)'
        }}>
          <div style={{ fontSize: '1rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Skor Kamu
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', fontFamily: 'Fredoka One, cursive' }}>
            {percentage}%
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => { localStorage.removeItem('user'); navigate('/'); }}
          style={{ width: '100%' }}
        >
          TRY AGAIN 🔄
        </button>
      </div>
    </div>
  );
}

export default Result;
