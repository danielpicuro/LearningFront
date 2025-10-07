import React, { useState } from 'react';
import './App.css';
import ListaTareas from './ListaTareas';
import BotonAgregar from './BotonAgregar';
import FormularioTarea from './FormularioTarea';

function App() {
  const saludar = () => alert('¡Hola desde el componente hijo!');
  const [tareas, setTareas] = useState(["Estudiar", "Comer", "Dormir"]);
  const [mensaje, setMensaje] = useState('Hola Mundo');
  const [contador, setContador] = useState(0);
  const [nombre, setNombre] = useState('Hola Mundo');
  const manejarCambio = (e) => setNombre(e.target.value);
  const manejarClickMensaje = () => {
    setMensaje('¡Has hecho clic!');
  };

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const reiniciar = () => setContador(0);
  const mas = () => setContador(prev => prev + 2);
  const agregarTarea = (texto) => {
    // Si está vacío, no agregamos nada
    if (texto.trim() === '') return;
    setTareas([...tareas, texto]);
  };

  
  //const agregar = (e) => setTareas(e.target.value + tareas)
  return (
    
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{mensaje}</h1>
      <button onClick={manejarClickMensaje}>Cambiar mensaje</button>

      <hr style={{ margin: '40px 0' }} />

      <h2>Contador: {contador > 0 && <p>Contador activo {contador}</p>}</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <button onClick={decrementar}>-</button>
        <button onClick={reiniciar}>Reiniciar</button>
        <button onClick={mas}>+</button>
        <input value={nombre} onChange={manejarCambio} placeholder="Escribe tu nombre" />
        <p>Hola {nombre}</p>

      </div>
      
            {/* Componente para escribir una nueva tarea */}
      <FormularioTarea onAgregar={agregarTarea} />
      {/* Componente que muestra las tareas */}
      <ListaTareas tareas={tareas} />
      <BotonAgregar onAgregar={agregarTarea} />

    </div>
    
  );
}

export default App;
