// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { FaTrophy, FaShieldAlt, FaUsers, FaCalendarAlt } from "react-icons/fa";
import StadiumBackground from "../components/StadiumBackground";

const AnimatedNumber = ({ value }) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const startTime = performance.now();
    const duration = 800;
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setDisplay(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(value);
    };
    requestAnimationFrame(step);
  }, [value]);
  return <span className="stat-num">{display}</span>;
};

const Home = () => {
  const leagues = useSelector((s) => s.leagues.leagues);
  const clubs = useSelector((s) => s.clubs.clubs);
  const players = useSelector((s) => s.players.players);
  const matches = useSelector((s) => s.matches.matches);
  const upcoming = matches.filter((m) => m.status === "À venir").slice(0, 5);

  const stats = [
    { label: "Championnats", value: leagues.length, icon: <FaTrophy />, color: "#F59E0B" },
    { label: "Clubs", value: clubs.length, icon: <FaShieldAlt />, color: "#10B981" },
    { label: "Joueurs", value: players.length, icon: <FaUsers />, color: "#3B82F6" },
    { label: "Matchs à venir", value: upcoming.length, icon: <FaCalendarAlt />, color: "#8B5CF6" },
  ];

  return (
    <div className="home-scene">
      <StadiumBackground />
      <div className="home-content fade-in">
        <h1>Tableau de bord</h1>
        <div className="dashboard">
          {stats.map((s) => (
            <div key={s.label} className="card stat slide-up">
              <div className="icon" style={{ color: s.color }}>{s.icon}</div>
              <h3>{s.label}</h3>
              <p className="stat-num"><AnimatedNumber value={s.value} /></p>
            </div>
          ))}
        </div>
        <h2>Prochains matchs</h2>
        <div className="grid">
          {upcoming.map((m) => {
            const home = clubs.find((c) => c.id === m.homeClubId);
            const away = clubs.find((c) => c.id === m.awayClubId);
            return (
              <div key={m.id} className="card match-item slide-up">
                <div>
                  <strong>{home?.name}</strong> vs <strong>{away?.name}</strong>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>{m.date} {m.time}</div>
                </div>
                <span className="btn secondary" style={{ fontSize: 12 }}>{m.status}</span>
              </div>
            );
          })}
          {upcoming.length === 0 && <p>Aucun match à venir.</p>}
        </div>
      </div>
    </div>
  );
};

export default Home;
