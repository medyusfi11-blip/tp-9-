// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { register } from "../actions/authActions";
import Football3D from "../components/Football3D";

const Register = () => {
  const [form, setForm] = useState({ nom: "", prenom: "", username: "", email: "", password: "", confirm: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.nom.trim()) errs.nom = "Ce champ est obligatoire.";
    if (!form.prenom.trim()) errs.prenom = "Ce champ est obligatoire.";
    if (!form.username.trim()) errs.username = "Ce champ est obligatoire.";
    if (!form.email.trim()) errs.email = "Ce champ est obligatoire.";
    if (!form.password.trim()) errs.password = "Ce champ est obligatoire.";
    if (!form.confirm.trim()) errs.confirm = "Ce champ est obligatoire.";
    if (form.password && form.confirm && form.password !== form.confirm) errs.confirm = "Les mots de passe ne correspondent pas.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      dispatch(register({ nom: form.nom, prenom: form.prenom, username: form.username, email: form.email, password: form.password }));
      setLoading(false);
      navigate("/login");
    }, 400);
  };

  const fe = (name) => fieldErrors[name];

  return (
    <div className="auth-layout">
      <aside className="auth-brand">
        <div className="brand-content">
          <div className="brand-circle">
            <div className="ball-glow">
              <Football3D size={120} />
            </div>
          </div>
          <h1 className="brand-title">FIFA Manager</h1>
          <p className="brand-tagline">{"Cr\u00e9ez votre compte administrateur."}</p>
        </div>
      </aside>
      <main className="auth-panel">
        <div className="auth-card">
          <h2 className="auth-heading">Inscription</h2>
          <p className="auth-sub">{"Rejoignez la plateforme de gestion."}</p>
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="nom">Nom</label>
                <input id="nom" name="nom" type="text" autoComplete="family-name" value={form.nom} onChange={handleChange} placeholder="Doe" aria-invalid={!!fe("nom")} />
                {fe("nom") && <span className="field-error">{fe("nom")}</span>}
              </div>
              <div className="field">
                <label htmlFor="prenom">Prenom</label>
                <input id="prenom" name="prenom" type="text" autoComplete="given-name" value={form.prenom} onChange={handleChange} placeholder="John" aria-invalid={!!fe("prenom")} />
                {fe("prenom") && <span className="field-error">{fe("prenom")}</span>}
              </div>
            </div>
            <div className="field">
              <label htmlFor="username">Nom d'utilisateur</label>
              <input id="username" name="username" type="text" autoComplete="username" value={form.username} onChange={handleChange} placeholder="johndoe" aria-invalid={!!fe("username")} />
              {fe("username") && <span className="field-error">{fe("username")}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="john@example.com" aria-invalid={!!fe("email")} />
              {fe("email") && <span className="field-error">{fe("email")}</span>}
            </div>
            <div className="field">
              <label htmlFor="password">Mot de passe</label>
              <div className="pwd-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="........"
                  aria-invalid={!!fe("password")}
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd((v) => !v)} aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}>
                  {showPwd ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {fe("password") && <span className="field-error">{fe("password")}</span>}
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirmation</label>
              <input id="confirm" name="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={handleChange} placeholder="........" aria-invalid={!!fe("confirm")} />
              {fe("confirm") && <span className="field-error">{fe("confirm")}</span>}
            </div>
            {error && <p className="auth-error" role="alert" aria-live="polite">{error}</p>}
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Inscription...
                </>
              ) : (
                "S'inscrire"
              )}
            </button>
          </form>
          <div className="auth-switch">
            <span>Deja un compte ?</span>
            <Link to="/login">Se connecter</Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
