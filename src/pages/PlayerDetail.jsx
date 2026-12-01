// src/pages/PlayerDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import PlayerAvatar from "../components/PlayerAvatar";

const PlayerDetail = () => {
  const { id } = useParams();
  const player = useSelector((s) => s.players.players.find((p) => String(p.id) === id));
  const club = useSelector((s) => s.clubs.clubs.find((c) => String(c.id) === player?.clubId));
  const matches = useSelector((s) => s.matches.matches.filter((m) => m.scorers?.includes(Number(id))));

  if (!player) return <p>Joueur introuvable</p>;

  return (
    <div>
      <h1>{player.name}</h1>
      <PlayerAvatar name={player.name} src={player.photo_url || player.photo} size={160} />
      <p>Pays: {player.country}</p>
      <p>Club: {club?.name}</p>
      <p>Position: {player.position}</p>
      <p>{"Num\u00e9ro: " + player.number}</p>
      <p>{"\u00c2ge: " + player.age}</p>
      <h3>Statistiques</h3>
      <p>{"Matchs jou\u00e9s: " + matches.length}</p>
      <p>{"Buts: " + (matches.length ? matches.reduce((a, m) => a + (m.scorers?.filter((x) => x === Number(id)).length || 0), 0) : 0)}</p>
      <Link to="/players">Retour</Link>
    </div>
  );
};

export default PlayerDetail;
