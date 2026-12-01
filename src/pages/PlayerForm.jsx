// src/pages/PlayerForm.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addPlayer, updatePlayer } from "../actions/playerActions";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

const PlayerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const clubs = useSelector((s) => s.clubs.clubs);
  const existing = useSelector((s) => s.players.players.find((p) => String(p.id) === id));

  const [form, setForm] = useState({ name: "", position: "", clubId: "", age: "", number: "", country: "", photo_url: "" });
  const [fileError, setFileError] = useState("");

  useEffect(() => {
    if (existing) setForm({
      name: existing.name,
      position: existing.position,
      clubId: existing.clubId,
      age: existing.age,
      number: existing.number,
      country: existing.country,
      photo_url: existing.photo_url || existing.photo || "",
    });
  }, [existing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    setFileError("");
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setFileError("Format non supporte (jpg, png, webp).");
      return;
    }
    if (file.size > MAX_SIZE) {
      setFileError("Fichier trop volumineux (max 2 Mo).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, photo_url: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, clubId: Number(form.clubId), age: Number(form.age), number: Number(form.number), photo_url: form.photo_url || null };
    if (id && existing) dispatch(updatePlayer({ ...existing, ...payload }));
    else dispatch(addPlayer(payload));
    navigate("/players");
  };

  return (
    <div>
      <h1>{id ? "Modifier un joueur" : "Ajouter un joueur"}</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <input name="position" placeholder="Position" value={form.position} onChange={handleChange} />
        <select name="clubId" value={form.clubId} onChange={handleChange} required>
          <option value="">Club</option>
          {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
        <input name="number" type="number" placeholder="Numero" value={form.number} onChange={handleChange} />
        <input name="country" placeholder="Pays d'origine" value={form.country} onChange={handleChange} />
        <label>Photo (URL)</label>
        <input name="photo_url" placeholder="https://..." value={form.photo_url && form.photo_url.startsWith("data:") ? "" : (form.photo_url || "")} onChange={handleChange} />
        <label>Importer une photo</label>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} />
        {fileError && <p className="error">{fileError}</p>}
        {form.photo_url && form.photo_url.startsWith("data:") && <p className="muted">Image importee.</p>}
        <div className="actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={() => navigate("/players")}>Retour</button>
        </div>
      </form>
    </div>
  );
};

export default PlayerForm;
