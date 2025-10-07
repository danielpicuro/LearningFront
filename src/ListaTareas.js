import React from 'react';

function ListaTareas({ tareas }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tareas.map((tarea, index) => (
        <li key={index}>{tarea}</li>
      ))}
    </ul>
  );
}

export default ListaTareas;
