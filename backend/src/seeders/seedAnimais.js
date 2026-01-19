const db = require('../database');

async function seedAnimais() {
  const animais = [
    {
      nome: 'Thor',
      especie: 'cão',
      idade: 3,
      descricao: 'Brincalhão, ativo e muito dócil.',
      imagem_url: 'https://placedog.net/300?id=10',
    },
    {
      nome: 'Luna',
      especie: 'gato',
      idade: 2,
      descricao: 'Carinhosa, tranquila e companheira.',
      imagem_url: 'https://placekitten.com/300/302',
    },
    {
      nome: 'Max',
      especie: 'cão',
      idade: 5,
      descricao: 'Leal e ótimo com crianças.',
      imagem_url: 'https://placedog.net/300?id=12',
    },
    {
      nome: 'Mia',
      especie: 'gato',
      idade: 1,
      descricao: 'Curiosa e muito brincalhona.',
      imagem_url: 'https://placekitten.com/301/300',
    }
  ];

  for (const animal of animais) {
    await db.query(
      `
      INSERT INTO animais (nome, idade, especie, descricao, imagem_url)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        animal.nome,
        animal.idade,
        animal.especie,
        animal.descricao,
        animal.imagem_url
      ]
    );
  }

  console.log('✅ Animais inseridos com sucesso!');
  process.exit();
}

seedAnimais();

