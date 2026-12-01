// src/pages/Leagues.jsx
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FaTrophy, FaShieldAlt, FaFutbol, FaMedal, FaStar,
  FaVenus, FaCrown
} from "react-icons/fa";

const leagueIcon = (name) => {
  const n = (name || "").toLowerCase();
  if (n.includes("women") || n.includes("femin")) return <FaVenus />;
  if (n.includes("fa cup")) return <FaTrophy />;
  if (n.includes("carabao") || n.includes("league cup")) return <FaTrophy />;
  if (n.includes("community shield")) return <FaShieldAlt />;
  if (n.includes("champions")) return <FaCrown />;
  if (n.includes("copa") || n.includes("cup")) return <FaTrophy />;
  if (n.includes("supercopa") || n.includes("super cup")) return <FaStar />;
  if (n.includes("premier")) return <FaMedal />;
  return <FaFutbol />;
};

const Leagues = () => {
  const leagues = useSelector((s) => s.leagues.leagues);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("name");

  const filtered = leagues
    .filter((l) => l.name.toLowerCase().includes(filter.toLowerCase()) || l.country.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => (a[sort] > b[sort] ? 1 : -1));

  return (
    <div>
      <h1>Championnats</h1>
      <div className="toolbar">
        <Link to="/addLeague" className="btn">Ajouter un championnat</Link>
        <input placeholder="Filtrer..." value={filter} onChange={(e) => setFilter(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Nom</option>
          <option value="country">Pays</option>
        </select>
        <span>Total: {leagues.length}</span>
      </div>
      <div className="grid">
        {filtered.map((l) => (
          <div key={l.id} className="card league-card">
            <div className="league-icon">{leagueIcon(l.name)}</div>
            <h3>{l.name}</h3>
            <p>{l.country}</p>
            <p>{l.season}</p>
            <div className="actions">
              <Link to={`/leagues/${l.id}/edit`} className="btn">Modifier</Link>
              <Link to={`/leagues/${l.id}`} className="btn">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leagues;
