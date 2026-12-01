// src/pages/ClubForm.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addClub, updateClub } from "../actions/clubActions";

const ClubForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const leagues = useSelector((s) => s.leagues.leagues);
  const existing = useSelector((s) => s.clubs.clubs.find((c) => String(c.id) === id));

  const [form, setForm] = useState({ name: "", abbr: "", country: "", city: "", leagueId: "", logo: "", logo_url: "" });

  useEffect(() => {
    if (existing) setForm({ name: existing.name, abbr: existing.abbr, country: existing.country, city: existing.city, leagueId: existing.leagueId, logo: existing.logo, logo_url: existing.logo_url || "" });
  }, [existing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, leagueId: Number(form.leagueId), logo_url: form.logo_url || null };
    if (id && existing) dispatch(updateClub({ ...existing, ...payload }));
    else dispatch(addClub(payload));
    navigate("/clubs");
  };

  return (
    <div>
      <h1>{id ? "Modifier un club" : "Ajouter un club"}</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <input name="abbr" placeholder="Abréviation" value={form.abbr} onChange={handleChange} />
        <input name="country" placeholder="Pays" value={form.country} onChange={handleChange} />
        <input name="city" placeholder="Ville" value={form.city} onChange={handleChange} />
        <select name="leagueId" value={form.leagueId} onChange={handleChange} required>
          <option value="">Championnat</option>
          {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <input name="logo" placeholder="Logo (url/emoji)" value={form.logo} onChange={handleChange} />
        <input name="logo_url" placeholder="URL du logo" value={form.logo_url} onChange={handleChange} />
        <div className="actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={() => navigate("/clubs")}>Retour</button>
        </div>
      </form>
    </div>
  );
};

export default ClubForm;
