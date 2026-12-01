// src/pages/LeagueForm.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addLeague, updateLeague } from "../actions/leagueActions";

const LeagueForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const existing = useSelector((s) => s.leagues.leagues.find((l) => String(l.id) === id));

  const [form, setForm] = useState({ name: "", country: "", season: "", year: 2026, status: "active" });

  useEffect(() => {
    if (existing) setForm({ name: existing.name, country: existing.country, season: existing.season, year: existing.year, status: existing.status });
  }, [existing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id && existing) {
      dispatch(updateLeague({ ...existing, ...form, year: Number(form.year) }));
    } else {
      dispatch(addLeague({ ...form, year: Number(form.year), statistics: { matchs: 0, clubs: 0 } }));
    }
    navigate("/leagues");
  };

  return (
    <div>
      <h1>{id ? "Modifier un championnat" : "Ajouter un championnat"}</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <input name="country" placeholder="Pays" value={form.country} onChange={handleChange} required />
        <input name="season" placeholder="Saison" value={form.season} onChange={handleChange} required />
        <input name="year" type="number" placeholder="Année" value={form.year} onChange={handleChange} required />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">Actif</option>
          <option value="suspendu">Suspendu</option>
        </select>
        <div className="actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={() => navigate("/leagues")}>Retour</button>
        </div>
      </form>
    </div>
  );
};

export default LeagueForm;
