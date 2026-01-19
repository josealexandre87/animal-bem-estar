import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import api from '../services/api';

function Agendamento() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nomeUsuario, setNomeUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataVisita, setDataVisita] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/agendamentos', {
        nome_usuario: nomeUsuario,
        email,
        telefone,
        data_visita: dataVisita,
        animal_id: id
      });

      alert('Agendamento realizado com sucesso!');
      navigate(-1);
    } catch (error) {
  console.error(error.response?.data || error);
  alert('Erro ao realizar agendamento');
}
  };

  return (
    <div className="container agendamento-page">
      <h1>Agendamento de Visita</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Seu nome"
          value={nomeUsuario}
          onChange={(e) => setNomeUsuario(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <input
          type="date"
          value={dataVisita}
          onChange={(e) => setDataVisita(e.target.value)}
          required
        />

        <button type="submit">Agendar Visita</button>
      </form>

      <button className="btn-voltar" onClick={() => navigate(-1)}>
        ← Voltar
      </button>
    </div>
  );
}

export default Agendamento;
