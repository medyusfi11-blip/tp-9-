// src/App.jsx
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeagues } from "./actions/leagueActions";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Leagues from "./pages/Leagues";
import LeagueDetail from "./pages/LeagueDetail";
import LeagueForm from "./pages/LeagueForm";
import Clubs from "./pages/Clubs";
import ClubDetail from "./pages/ClubDetail";
import ClubForm from "./pages/ClubForm";
import Players from "./pages/Players";
import PlayerDetail from "./pages/PlayerDetail";
import PlayerForm from "./pages/PlayerForm";
import Matches from "./pages/Matches";
import MatchDetail from "./pages/MatchDetail";
import MatchForm from "./pages/MatchForm";

const Protected = ({ children }) => {
  const isAuth = useSelector((s) => s.auth.isAuthenticated);
  const loc = useLocation();
  if (!isAuth) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
};

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const hideNav = location.pathname === "/login" || location.pathname === "/register";
  const isAuthPage = hideNav;

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  // 3D tilt on cards
  useEffect(() => {
    const handleMove = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px)`;
    };
    const handleLeave = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (card) card.style.transform = "";
    };
    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave, true);
    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave, true);
    };
  }, []);

  return (
    <div className="app">
      {!hideNav && <Navbar />}
      <main className={isAuthPage ? "auth-main" : "container fade-in"}>
        <div key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Protected><Home /></Protected>} />
          <Route path="/about" element={<Protected><About /></Protected>} />
          <Route path="/logout" element={<Protected><Navigate to="/login" replace /></Protected>} />
          <Route path="/leagues" element={<Protected><Leagues /></Protected>} />
          <Route path="/leagues/:id" element={<Protected><LeagueDetail /></Protected>} />
          <Route path="/addLeague" element={<Protected><LeagueForm /></Protected>} />
          <Route path="/leagues/:id/edit" element={<Protected><LeagueForm /></Protected>} />
          <Route path="/clubs" element={<Protected><Clubs /></Protected>} />
          <Route path="/clubs/:id" element={<Protected><ClubDetail /></Protected>} />
          <Route path="/addclub" element={<Protected><ClubForm /></Protected>} />
          <Route path="/clubs/:id/edit" element={<Protected><ClubForm /></Protected>} />
          <Route path="/players" element={<Protected><Players /></Protected>} />
          <Route path="/players/:id" element={<Protected><PlayerDetail /></Protected>} />
          <Route path="/addplayer" element={<Protected><PlayerForm /></Protected>} />
          <Route path="/players/:id/edit" element={<Protected><PlayerForm /></Protected>} />
          <Route path="/matchs" element={<Protected><Matches /></Protected>} />
          <Route path="/matchs/:id" element={<Protected><MatchDetail /></Protected>} />
          <Route path="/addMatch" element={<Protected><MatchForm /></Protected>} />
          <Route path="/matchs/:id/edit" element={<Protected><MatchForm /></Protected>} />
        </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
