import { Routes, Route } from 'react-router-dom';
import './App.css';
import Footer from './Components/Footer';
import Header from './Components/Header';
import Project from './Pages/Project'
import Pnf from './Pages/Pnf';
import Home from './Pages/Home'; 
import About from './Pages/About';

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Project" element={<Project />} />
        <Route path="/About" element={<About />} />
        

        <Route path="*" element={<Pnf />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
