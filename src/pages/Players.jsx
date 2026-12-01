// src/pages/Players.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PlayerAvatar from "../components/PlayerAvatar";

const Players = () => {
  const players = useSelector((s) => s.players.players);
  return (
    <div>
      <h1>Joueurs</h1>
      <div className="toolbar">
        <Link to="/addplayer" className="btn">Ajouter un joueur</Link>
        <span>Total: {players.length}</span>
      </div>
      <div className="grid">
        {players.map((p) => (
          <div key={p.id} className="card">
            <PlayerAvatar name={p.name} src={p.photo_url || p.photo} size={96} />
            <h3>{p.name}</h3>
            <p>#{p.number}</p>
            <div className="actions">
              <Link to={`/players/${p.id}/edit`} className="btn">Modifier</Link>
              <Link to={`/players/${p.id}`} className="btn">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Players;
