import { useEffect, useState } from "react";
import api from "../services/api";
import CardAnimal from "../components/CardAnimal";

export default function ListaAnimais() {
  const [animais, setAnimais] = useState([]);
  useEffect(() => {
    api
      .get("/animais")
      .then((response) => setAnimais(response.data))
      .catch((error) => {
        console.error(error);
        alert("Erro ao carregar animais");
      });
  }, []);

  return (
    <div className="container">
      {" "}
      <h1>🐾 Animais para Adoção</h1>{" "}
      <div className="grid">
        {" "}
        {animais.map((animal) => (
          <CardAnimal key={animal.id} animal={animal} />
        ))}{" "}
      </div>{" "}
    </div>
  );
}
