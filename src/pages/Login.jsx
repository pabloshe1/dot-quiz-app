import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('user', name);
      localStorage.removeItem('quizProgress');
      navigate('/quiz');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '450px', marginTop: '3rem' }}>
      <div className="card">
        <h1 style={{ 
          fontFamily: 'Fredoka One, cursive', 
          fontSize: '3rem', 
          textAlign: 'center', 
          marginBottom: '0.5rem',
          transform: 'rotate(-3deg)',
          color: 'var(--comic-blue)'
        }}>
          QUIZ!
        </h1>
        <p style={{ 
          textAlign: 'center', 
          marginBottom: '2rem', 
          fontSize: '1.2rem',
          color: '#666'
        }}>
          Yuk tes pengetahuan kamu! 🧠
        </p>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="name">Nama kamu siapa?</label>
            <input
              id="name"
              type="text"
              placeholder="Tulis nama di sini..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            START →
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
