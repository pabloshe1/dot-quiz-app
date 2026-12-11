import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

function Navbar() {
  const user = localStorage.getItem('user');
  return (
    <nav className="navbar">
      <div className="brand">⚡ DOT Quiz</div>
      {user && <div className="user">Hi, {user}</div>}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
