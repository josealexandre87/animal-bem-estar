import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container hero">
      <div className="hero-content">
        <h1>
          Encontre seu novo <br />
          <span>companheiro</span>
        </h1>

        <p>
          O projeto Animal Bem-Estar conecta animais resgatados
          a pessoas dispostas a oferecer amor, cuidado e apoio.
        </p>

        <Link to="/animais">
          <button>Conhecer os Animais 🐾</button>
        </Link>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b"
          alt="Animais"
        />
      </div>
    </div>
  );
}


