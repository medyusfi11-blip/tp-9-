// src/pages/Clubs.jsx
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ClubLogo from "../components/ClubLogo";

const Clubs = () => {
  const clubs = useSelector((s) => s.clubs.clubs);
  const leagues = useSelector((s) => s.leagues.leagues);
  const players = useSelector((s) => s.players.players);
  const [leagueFilter, setLeagueFilter] = useState("");
  const [playerCount, setPlayerCount] = useState("");

  const filtered = clubs.filter((c) => {
    if (leagueFilter && String(c.leagueId) !== leagueFilter) return false;
    if (playerCount) {
      const n = players.filter((p) => p.clubId === c.id).length;
      if (playerCount === "more5" && n <= 5) return false;
      if (playerCount === "less5" && n > 5) return false;
    }
    return true;
  });

  return (
    <div>
      <h1>Clubs</h1>
      <div className="toolbar">
        <Link to="/addclub" className="btn">Ajouter un club</Link>
        <select value={leagueFilter} onChange={(e) => setLeagueFilter(e.target.value)}>
          <option value="">Tous championnats</option>
          {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <select value={playerCount} onChange={(e) => setPlayerCount(e.target.value)}>
          <option value="">Tous</option>
          <option value="more5">Plus de 5 joueurs</option>
          <option value="less5">5 joueurs ou moins</option>
        </select>
        <span>Total: {clubs.length}</span>
      </div>
      <div className="grid">
        {filtered.map((c) => (
          <div key={c.id} className="card">
            <ClubLogo name={c.name} src={c.logo_url || c.logo} size={64} />
            <h3>{c.name}</h3>
            <div className="actions">
              <Link to={`/clubs/${c.id}/edit`} className="btn">Modifier</Link>
              <Link to={`/clubs/${c.id}`} className="btn">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;

