// src/pages/MatchDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

const MatchDetail = () => {
  const { id } = useParams();
  const match = useSelector((s) => s.matches.matches.find((m) => String(m.id) === id));
  const league = useSelector((s) => s.leagues.leagues.find((l) => String(l.id) === match?.leagueId));
  const clubs = useSelector((s) => s.clubs.clubs);
  const home = clubs.find((c) => c.id === match?.homeClubId);
  const away = clubs.find((c) => c.id === match?.awayClubId);
  const players = useSelector((s) => s.players.players);

  if (!match) return <p>Match introuvable</p>;

  const winner = match.status === "Terminé"
    ? (match.homeScore > match.awayScore ? home?.name : match.awayScore > match.homeScore ? away?.name : "Nul")
    : "—";

  return (
    <div>
      <h1>Détail match</h1>
      <p>Club gagnant: {winner}</p>
      <p>Championnat: {league?.name}</p>
      <p>Pays: {league?.country}</p>
      <p>Date: {match.date} {match.time}</p>
      <p>Durée: {match.status === "À venir" ? 0 : match.duration} min</p>
      <p>Statut: {match.status}</p>
      <h3>Club à domicile</h3>
      <p>{home?.name} — Score: {match.status === "À venir" ? 0 : match.homeScore}</p>
      <p>Buteurs: {match.status === "À venir" ? "—" : (match.scorers || []).map((sid) => players.find((p) => p.id === sid)?.name).filter(Boolean).join(", ") || "Aucun"}</p>
      <h3>Club à l'extérieur</h3>
      <p>{away?.name} — Score: {match.status === "À venir" ? 0 : match.awayScore}</p>
      <Link to="/matchs">Retour</Link>
    </div>
  );
};

export default MatchDetail;
