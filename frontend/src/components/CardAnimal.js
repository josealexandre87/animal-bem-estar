import { Link } from 'react-router-dom';

export default function CardAnimal({ animal }) {
  if (!animal) return null;

  return (
    <div className="card">
      <img
        src={animal.imagem_url}
        alt={animal.nome}
        onError={(e) => {
          e.target.src =
            animal.especie === 'gato'
              ? 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91'
              : 'https://images.unsplash.com/photo-1558788353-f76d92427f16';
        }}
      />

      <h3>{animal.nome}</h3>

      <p className="descricao">
        <strong>Descrição:</strong> {animal.descricao}
      </p>

      <p className="info">
        <strong>Espécie:</strong> {animal.especie} <br />
        <strong>Idade:</strong> {animal.idade} anos
      </p>

      <div className="actions">
        {/* 🔥 ISSO É O MAIS IMPORTANTE */}
        <Link to={`/agendamento/${animal.id}`}>
          <button>Agendar Visita</button>
        </Link>

        <Link to={`/doacao/${animal.id}`}>
          <button>Ajuda Financeira</button>
        </Link>
      </div>
    </div>
  );
}


