
import { BrowserRouter, Routes, Route } from 'react-router-dom';


import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Importação das Páginas 
// Ajustado para: src/components/pages/NomeDaPasta/Arquivo.js
import Home from './components/pages/Home/Home';
import Sobre from './components/pages/Sobre/Sobre';
import Servicos from './components/pages/Servicos/Servicos';
import Contato from './components/pages/Contato/Contato';
import Equipe from './components/pages/Equipe/Equipe';
import NotFound from './components/pages/NotFound/NotFound';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;