
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayerList from "./components/playerList";

function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>⚽ Fifa Ultimate Cards</h1> {/* Display the title of the app */}
      <PlayerList /> {/* Render the PlayerList component to display the list of players */}
    </div>
  );
}

export default App;