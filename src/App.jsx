import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayerList from "./PlayerList";

function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>⚽ Fifa Ultimate Cards</h1>
      <PlayerList />
    </div>
  );
}

export default App;