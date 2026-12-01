// src/pages/Matches.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ClubLogo from "../components/ClubLogo";

const Matches = () => {
  const matches = useSelector((s) => s.matches.matches);
  const clubs = useSelector((s) => s.clubs.clubs);
  const leagues = useSelector((s) => s.leagues.leagues);

  return (
    <div>
      <h1>Matchs</h1>
      <div className="toolbar">
        <Link to="/addMatch" className="btn">Ajouter un match</Link>
        <span>Total: {matches.length}</span>
      </div>
      <div className="grid">
        {matches.map((m) => {
          const home = clubs.find((c) => c.id === m.homeClubId);
          const away = clubs.find((c) => c.id === m.awayClubId);
          const league = leagues.find((l) => l.id === m.leagueId);
          const finished = m.status === "Terminé";
          return (
            <div key={m.id} className="card match-card slide-up">
              <div className="match-league">{league?.name || "Compétition"}</div>
              <div className="match-teams">
                <div className="match-team">
                  <ClubLogo name={home?.name} src={home?.logo_url || home?.logo} size={64} />
                  <span className="match-team-name">{home?.name || "?"}</span>
                </div>
                <div className="match-vs">
                  <span className="vs-ball">⚽</span>
                  <span className="vs-text">VS</span>
                  {finished && <span className="match-score">{m.homeScore} - {m.awayScore}</span>}
                </div>
                <div className="match-team">
                  <ClubLogo name={away?.name} src={away?.logo_url || away?.logo} size={64} />
                  <span className="match-team-name">{away?.name || "?"}</span>
                </div>
              </div>
              <div className="match-meta">
                <span>{m.date} {m.time}</span>
                <span className={`match-status ${finished ? "status-finished" : "status-upcoming"}`}>{m.status}</span>
              </div>
              <div className="actions">
                <Link to={`/matchs/${m.id}/edit`} className="btn">Modifier</Link>
                <Link to={`/matchs/${m.id}`} className="btn">Détail</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Matches;
