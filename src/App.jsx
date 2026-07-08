import Boton from './Boton';
import './App.css';

function App() {
  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Props</h2>

      <h2>
        Un props trabaja de manera similar a una función con parámetros.
      </h2>

      <h2>
        Un Componente trabaja de la mano con los props. Es similar a crear una
        etiqueta en HTML.
      </h2>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Boton texto="Boton 1" colorClase="btn-1"></Boton>
        <Boton texto="Boton 2" colorClase="btn-2"></Boton>
        <Boton texto="Boton 3" colorClase="btn-3"></Boton>
      </div>

      <br />
      <br />

      <h2>Creado por: "Su nombre:"</h2>
    </main>
  );
}
export default App;