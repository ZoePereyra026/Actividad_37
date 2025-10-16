import React, { useContext } from 'react';
import { ListaContexto } from '../context/ListaContexto';

const Lista = () => {
  const { estado, enviarAccion } = useContext(ListaContexto);

  const eliminarElemento = (id) => {
    enviarAccion({ type: 'ELIMINAR_ELEMENTO', payload: id });
  };

  return (
    <div>
      <h2 className='listaUsuario'>Lista de Citas de Usuario</h2>

      {estado.elementos.length === 0 ? (
        <p>No hay elementos en la lista.</p>
      ) : (
        <ul>
          {estado.elementos.map((elemento) => (
            <li 
            key={elemento.id} 
            style={{ 
                border: '2.5px solid #ccc', 
                borderRadius: '10px',
                padding: '20px', 
                marginBottom: '15px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' }}>
              <span>{elemento.texto}</span>
              <button id = "botonEliminar" onClick={() => eliminarElemento(elemento.id)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Lista;