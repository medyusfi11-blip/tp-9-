// src/components/ClubLogo.jsx
import { useState } from "react";

const initials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const ClubLogo = ({ name, src, size = 64 }) => {
  const [failed, setFailed] = useState(false);
  const url = src && !failed ? src : null;
  const style = { width: size, height: size };
  if (url) {
    return (
      <img
        // eslint-disable-next-line jsx-a11y/img-redundant-alt
        src={url}
        alt={`Logo ${name}`}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ ...style, objectFit: "contain" }}
      />
    );
  }
  return (
    <div className="club-logo-fallback" style={style} aria-label={`Logo ${name}`}>
      {initials(name)}
    </div>
  );
};

export default ClubLogo;
