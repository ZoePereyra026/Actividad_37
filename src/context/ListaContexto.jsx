import React, { createContext, useReducer, useEffect } from 'react';

const estadoInicial = {
  elementos: [],
};

const reductorLista = (estado, accion) => {
  switch (accion.type) {
    case 'AGREGAR_ELEMENTO': {
      const nuevosElementos = [...estado.elementos, accion.payload];
      localStorage.setItem('lista', JSON.stringify(nuevosElementos));
      return { ...estado, elementos: nuevosElementos };
    }
    case 'ELIMINAR_ELEMENTO': {
      const elementosFiltrados = estado.elementos.filter(
        (elemento) => elemento.id !== accion.payload
      );
      localStorage.setItem('lista', JSON.stringify(elementosFiltrados));
      return { ...estado, elementos: elementosFiltrados };
    }
    case 'CARGAR_ELEMENTOS': {
      return { ...estado, elementos: accion.payload };
    }
    default:
      return estado;
  }
};

export const ListaContexto = createContext();

const ListaProveedor = ({ children }) => {
  const [estado, enviarAccion] = useReducer(reductorLista, estadoInicial);

  useEffect(() => {
    const datosGuardados = JSON.parse(localStorage.getItem('lista')) || [];
    enviarAccion({ type: 'CARGAR_ELEMENTOS', payload: datosGuardados });
  }, []);

  return (
    <ListaContexto.Provider value={{ estado, enviarAccion }}>
      {children}
    </ListaContexto.Provider>
  );
};

export default ListaProveedor;