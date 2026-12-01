// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaFutbol, FaTrophy, FaShieldAlt, FaUsers, FaCalendarAlt, FaInfoCircle, FaHome, FaSignOutAlt } from "react-icons/fa";
import { logout } from "../actions/authActions";

const links = [
  { to: "/", label: "Accueil", icon: <FaHome /> },
  { to: "/about", label: "À propos", icon: <FaInfoCircle /> },
  { to: "/leagues", label: "Championnats", icon: <FaTrophy /> },
  { to: "/clubs", label: "Clubs", icon: <FaShieldAlt /> },
  { to: "/matchs", label: "Matchs", icon: <FaCalendarAlt /> },
  { to: "/players", label: "Joueurs", icon: <FaUsers /> },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <FaFutbol /> FIFA Manager
      </NavLink>
      <div className="nav-left">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
            {l.icon} {l.label}
          </NavLink>
        ))}
      </div>
      <div className="nav-right">
        {isAuthenticated ? (
          <>
            <span className="user">{user?.username}</span>
            <button onClick={handleLogout}><FaSignOutAlt /> Déconnexion</button>
          </>
        ) : (
          <NavLink to="/login" className="nav-link">Connexion</NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
