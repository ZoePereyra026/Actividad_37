import React, { useState, useContext, useRef } from 'react';
import { ListaContexto } from '../context/ListaContexto';

const Formulario = () => {
  const [texto, setTexto] = useState('');
  const { enviarAccion } = useContext(ListaContexto);
  let nextId = useRef(0);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!texto) return; 

    const nuevoElemento = {
      id: nextId.current++,
      texto,
    };

    enviarAccion({ type: 'AGREGAR_ELEMENTO', payload: nuevoElemento });
    setTexto('');
  };

  return (
    <form id="formulario" onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input 
        id='texto'
        type="text"
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
        placeholder=" Escribe un nuevo elemento..."
      />
      <button type="submit">Agregar</button>
    </form>
  );
};

export default Formulario;