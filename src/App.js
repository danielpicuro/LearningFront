import React, { useState } from 'react';
import './App.css';

function App() {
  const [mensaje, setMensaje] = useState('Hola Mundo');

  const manejarClick = () => {
    setMensaje('¡Has hecho clic!');
  };

  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{mensaje}</h1>
      <button onClick={manejarClick}>Haz clic</button>
    </div>
  );
}

export default App;
