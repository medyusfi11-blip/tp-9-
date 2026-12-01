// src/pages/LeagueDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

const LeagueDetail = () => {
  const { id } = useParams();
  const league = useSelector((s) => s.leagues.leagues.find((l) => String(l.id) === id));
  const clubs = useSelector((s) => s.clubs.clubs.filter((c) => String(c.leagueId) === id));
  const matches = useSelector((s) => s.matches.matches.filter((m) => String(m.leagueId) === id));

  if (!league) return <p>Championnat introuvable</p>;

  return (
    <div>
      <h1>{league.name}</h1>
      <p>Pays: {league.country}</p>
      <p>Saison: {league.season} ({league.year})</p>
      <h3>Statistiques</h3>
      <p>Matchs: {matches.length || league.statistics?.matchs}</p>
      <p>Clubs: {clubs.length || league.statistics?.clubs}</p>
      <p>Statut: {league.status}</p>
      <Link to="/leagues">Retour</Link>
    </div>
  );
};

export default LeagueDetail;
