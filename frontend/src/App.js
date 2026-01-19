import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import ListaAnimais from './pages/ListaAnimais';
import Doacao from './pages/Doacao';
import Agendamento from './pages/Agendamento';

import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />

      <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animais" element={<ListaAnimais />} />
        <Route path="/doacao/:id" element={<Doacao />} />
        <Route path="/agendamento/:id" element={<Agendamento />} />
      </Routes>
      </main>
      
      <Footer />
    </>
  );
}

export default App;




