import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Doacao() {
  const navigate = useNavigate();
  const [valor, setValor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!valor) {
      alert("Informe um valor");
      return;
    }

    alert("Obrigado por ajudar nosso abrigo! 🧡");
    navigate(-1);
  };

  return (
    <div className="container doacao-page">
      <h1>Ajuda Financeira</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Valor em R$"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <button type="submit">Doar</button>
      </form>

      <button onClick={() => navigate(-1)}>← Voltar</button>
    </div>
  );
}

export default Doacao;
