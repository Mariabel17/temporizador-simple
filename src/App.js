import logo from './logo.svg';
import './App.css';
import Temporizador from './Temporizador';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Temporizador de React</p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
        </a>
        <div>

        <Temporizador/>

        </div>


      </header>
    </div>
  );
}

export default App;
