// src/pages/ClubDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ClubLogo from "../components/ClubLogo";

const ClubDetail = () => {
  const { id } = useParams();
  const club = useSelector((s) => s.clubs.clubs.find((c) => String(c.id) === id));
  const league = useSelector((s) => s.leagues.leagues.find((l) => String(l.id) === club?.leagueId));
  const players = useSelector((s) => s.players.players.filter((p) => String(p.clubId) === id));
  const matches = useSelector((s) => s.matches.matches.filter((m) => String(m.homeClubId) === id || String(m.awayClubId) === id));
  const won = matches.filter((m) => {
    if (m.status !== "Terminé") return false;
    const isHome = String(m.homeClubId) === id;
    const hs = m.homeScore ?? 0, as = m.awayScore ?? 0;
    return isHome ? hs > as : as > hs;
  }).length;

  if (!club) return <p>Club introuvable</p>;

  return (
    <div>
      <h1>{club.name} ({club.abbr})</h1>
      <ClubLogo name={club.name} src={club.logo_url || club.logo} size={120} />
      <p>Pays: {club.country} — Ville: {club.city}</p>
      <p>Championnat: {league?.name}</p>
      <h3>Statistiques</h3>
      <p>Joueurs: {players.length}</p>
      <p>Matchs joués: {matches.length}</p>
      <p>Matchs gagnés: {won}</p>
      <h3>Joueurs</h3>
      <div className="grid">
        {players.map((p) => (
          <div key={p.id} className="card small">
            <p>{p.name} (#{p.number})</p>
            <p>{p.position}</p>
          </div>
        ))}
      </div>
      <Link to="/clubs">Retour</Link>
    </div>
  );
};

export default ClubDetail;
