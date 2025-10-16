import React from 'react';
import ListaProveedor from './context/ListaContexto';
import Formulario from './components/Formulario';
import Lista from './components/Lista';
import './App.css';

function App() {
  return (
    <ListaProveedor>
      <div className="App" style={{ fontFamily: 'sans-serif, Arial, Calibri', padding: '20px' }}>
        <h1 style={{ textAlign: 'center' }}>Citas de los Usuarios</h1>
        <Formulario />
        <Lista />
      </div>
    </ListaProveedor>
  );
}

export default App;