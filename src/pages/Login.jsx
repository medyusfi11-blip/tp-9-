// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { login } from "../actions/authActions";
import Football3D from "../components/Football3D";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!username.trim()) errs.username = "Ce champ est obligatoire.";
    if (!password.trim()) errs.password = "Ce champ est obligatoire.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      const ok = dispatch(login({ username, password }));
      setLoading(false);
      if (ok) navigate("/");
      else setError("Nom d'utilisateur ou mot de passe incorrect.");
    }, 400);
  };

  return (
    <div className="auth-layout">
      <aside className="auth-brand">
        <div className="brand-content">
          <div className="brand-circle">
            <div className="ball-drop">
              <div className="ball-glow">
                <Football3D size={120} />
              </div>
            </div>
            <div className="ball-shadow" aria-hidden="true" />
          </div>
          <h1 className="brand-title">FIFA Manager</h1>
          <p className="brand-tagline">{"Plateforme de gestion des comp\u00e9titions et clubs."}</p>
        </div>
      </aside>
      <main className="auth-panel">
        <div className="auth-card">
          <h2 className="auth-heading">Connexion</h2>
          <p className="auth-sub">{"Acc\u00e9dez \u00e0 votre espace administrateur."}</p>
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="field">
              <label htmlFor="username">Nom d'utilisateur</label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                aria-invalid={!!fieldErrors.username}
                aria-describedby={fieldErrors.username ? "username-error" : undefined}
              />
              {fieldErrors.username && <span id="username-error" className="field-error">{fieldErrors.username}</span>}
            </div>
            <div className="field">
              <label htmlFor="password">Mot de passe</label>
              <div className="pwd-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="........"
                  aria-invalid={!!fieldErrors.password}
                  aria-describedby={fieldErrors.password ? "password-error" : undefined}
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd((v) => !v)} aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}>
                  {showPwd ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {fieldErrors.password && <span id="password-error" className="field-error">{fieldErrors.password}</span>}
            </div>
            {error && <p className="auth-error" role="alert" aria-live="polite">{error}</p>}
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Connexion...
                </>
              ) : (
                "Se connecter"
              )}
            </button>
          </form>
          <div className="auth-switch">
            <span>Pas encore de compte ?</span>
            <Link to="/register">{"Cr\u00e9er un compte"}</Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
