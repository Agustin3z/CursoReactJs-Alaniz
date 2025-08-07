import React from 'react';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Agregamos fuentes de Google
const style = document.createElement('style');
style.innerHTML = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');
`;
document.head.appendChild(style);

function App() {
  return (
    <div className="App" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <NavBar />
      <main className="container py-4">
        <ItemListContainer greeting="¡Bienvenido a nuestra tienda online!" />
      </main>
      <footer className="bg-dark text-white text-center py-3 mt-4">
        <p>© 2023 MiTienda - Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

export default App;