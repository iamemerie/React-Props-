import players from "./players";
import Player from "./player";

const PlayerList = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      {players.map((player, index) => (
        <Player key={index} {...player} /> {/* Spread player properties as props to the Player component */ }
      ))}
    </div>
  );
};

export default PlayerList;