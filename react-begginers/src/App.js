import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>My Simple Website</h1>
      </header>

      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

      <div class="container">
        <div class="card">
          <h2>Welcome</h2>
          <p>This is a simple website design using HTML and CSS.</p>
        </div>

        <div class="card">
          <h2>About</h2>
          <p>You can modify this design easily and practice.</p>
        </div>
      </div>

      <footer>
        <p>&copy; 2026 Simple Design</p>
      </footer>
    </div>
  );
}

export default App;
