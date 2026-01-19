import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <nav className="nav-left">
        <Link to="/">Home</Link>
        <Link to="/animais">Animais</Link>
      </nav>

      <div className="nav-right">
        <h1>Animal <span>Bem Estar</span></h1>
      </div>
    </header>
  );
}

