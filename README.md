# 🐾 Animal Bem-Estar

Plataforma web desenvolvida para conectar animais resgatados a pessoas interessadas em adoção, visitas presenciais e apoio financeiro a abrigos.

O sistema permite visualizar animais disponíveis, agendar visitas e realizar doações simbólicas, promovendo o bem-estar animal e a conscientização social.

---

## 📸 Demonstração

### Tela Inicial
![Home](./screenshots/home.png)

### Lista de Animais
![Animais](./screenshots/animais.png)

### Agendamento de Visita
![Agendamento](./screenshots/agendamento.png)

### Ajuda Financeira
![Doação](./screenshots/doacao.png)

🎥 **GIF do sistema em funcionamento:**

![Demo](./screenshots/demo.gif)

---

## 🚀 Funcionalidades

- 📋 Listagem de animais disponíveis para adoção
- 🐶 Exibição de informações detalhadas dos animais
- 📅 Agendamento de visitas presenciais
- 💰 Simulação de ajuda financeira ao abrigo
- 🗄️ Persistência de dados em banco MySQL
- 🌐 Integração frontend + backend via API REST

---

## 🧱 Arquitetura do Projeto

```text
animal-bem-estar/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routes/
│   │   └── seeders/
│   │── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │── services/
│   │   └── styles/
│   │── App.js
│   │── index.js
│   └── package.json
└───README.md
```
## 🛠️ Tecnologias Utilizadas

### Frontend
- React
- React Router DOM
- Axios
- CSS puro

### Backend
- Node.js
- Express
- MySQL
- mysql2
- dotenv

---

## ⚙️ Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js
- MySQL
- npm ou yarn

---

### 🔹 Backend

```bash
cd backend
npm install
npm run dev
```
Crie um arquivo .env na pasta backend com o seguinte conteúdo:

```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=animal_bem_estar
DB_PORT=3306
```
Para popular o banco de dados com animais de exemplo:
```bash
npm run seed:animais
```
Mas já está inserido junto em:
```bash
"frontend/package.json:

scripts": {
  "dev": "nodemon src/server.js",
  "seed:animais": "node src/seeders/seedAnimais.js"
}
```
e quando executar "npm run dev" já vai popular!

---

### 🔹 Frontend

```bash
cd frontend
npm install
npm start
```
Acesse no navegador:

👉 http://localhost:3000

---

## 📌 Status do Projeto

- ✅ Funcional  
- ✅ Persistência de dados  
- ✅ Integração frontend/backend  

---

## 👨‍💻 Autor

**José Alexandre**  
Engenheiro de Software  

Projeto desenvolvido como trabalho acadêmico.
