import React, { useState } from 'react';

function FormularioTarea({ onAgregar }) {
  const [texto, setTexto] = useState('');

  const manejarCambio = (e) => {
    setTexto(e.target.value);
  };

  const manejarSubmit = (e) => {
    e.preventDefault(); // evita que la página se recargue
    onAgregar(texto);   // llama a la función del padre (App)
    setTexto('');       // limpia el input
  };

  return (
    <form onSubmit={manejarSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={texto}
        onChange={manejarCambio}
        placeholder="Escribe una tarea"
        style={{
          padding: '8px',
          width: '200px',
          marginRight: '10px',
        }}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default FormularioTarea;
