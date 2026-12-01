// src/pages/MatchForm.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addMatch, updateMatch } from "../actions/matchActions";

const MatchForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const leagues = useSelector((s) => s.leagues.leagues);
  const clubs = useSelector((s) => s.clubs.clubs);
  const players = useSelector((s) => s.players.players);
  const existing = useSelector((s) => s.matches.matches.find((m) => String(m.id) === id));

  const [form, setForm] = useState({ leagueId: "", homeClubId: "", awayClubId: "", date: "", time: "", status: "À venir", homeScore: "", awayScore: "", duration: 0, scorers: [] });

  useEffect(() => {
    if (existing) setForm({
      leagueId: existing.leagueId,
      homeClubId: existing.homeClubId,
      awayClubId: existing.awayClubId,
      date: existing.date,
      time: existing.time,
      status: existing.status,
      homeScore: existing.homeScore ?? "",
      awayScore: existing.awayScore ?? "",
      duration: existing.duration ?? 0,
      scorers: existing.scorers || [],
    });
  }, [existing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const leagueClubs = clubs.filter((c) => String(c.leagueId) === String(form.leagueId));

  const toggleScorer = (pid) => {
    setForm((f) => ({
      ...f,
      scorers: f.scorers.includes(pid) ? f.scorers.filter((x) => x !== pid) : [...f.scorers, pid],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      leagueId: Number(form.leagueId),
      homeClubId: Number(form.homeClubId),
      awayClubId: Number(form.awayClubId),
      homeScore: form.status === "À venir" ? null : (form.homeScore === "" ? null : Number(form.homeScore)),
      awayScore: form.status === "À venir" ? null : (form.awayScore === "" ? null : Number(form.awayScore)),
      duration: Number(form.duration) || 0,
    };
    if (id && existing) dispatch(updateMatch({ ...existing, ...payload }));
    else dispatch(addMatch(payload));
    navigate("/matchs");
  };

  return (
    <div>
      <h1>{id ? "Modifier un match" : "Ajouter un match"}</h1>
      <form onSubmit={handleSubmit} className="form">
        <select name="leagueId" value={form.leagueId} onChange={handleChange} required>
          <option value="">Championnat</option>
          {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <select name="homeClubId" value={form.homeClubId} onChange={handleChange} required>
          <option value="">Club domicile</option>
          {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select name="awayClubId" value={form.awayClubId} onChange={handleChange} required>
          <option value="">Club extérieur</option>
          {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
        <input name="time" type="time" value={form.time} onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>
        {form.status === "Terminé" && (
          <>
            <input name="homeScore" type="number" placeholder="Score domicile" value={form.homeScore} onChange={handleChange} />
            <input name="awayScore" type="number" placeholder="Score extérieur" value={form.awayScore} onChange={handleChange} />
            <input name="duration" type="number" placeholder="Durée (min)" value={form.duration} onChange={handleChange} />
            <div>
              <p>Buteurs:</p>
              {players.filter((p) => [Number(form.homeClubId), Number(form.awayClubId)].includes(p.clubId)).map((p) => (
                <label key={p.id}>
                  <input type="checkbox" checked={form.scorers.includes(p.id)} onChange={() => toggleScorer(p.id)} /> {p.name}
                </label>
              ))}
            </div>
          </>
        )}
        <div className="actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={() => navigate("/matchs")}>Retour</button>
        </div>
      </form>
    </div>
  );
};

export default MatchForm;
