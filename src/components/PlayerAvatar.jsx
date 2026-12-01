// src/components/PlayerAvatar.jsx
import { useState } from "react";

const initials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const PlayerAvatar = ({ name, src, size = 96 }) => {
  const [failed, setFailed] = useState(false);
  const url = src && !failed ? src : null;
  const style = { width: size, height: size };
  if (url) {
    return (
      // eslint-disable-next-line jsx-a11y/img-redundant-alt
      <img
        src={url}
        alt={`Photo de ${name}`}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ ...style, objectFit: "cover", borderRadius: "12px" }}
      />
    );
  }
  return (
    <div className="avatar-fallback" style={style} aria-label={`Avatar de ${name}`}>
      {initials(name)}
    </div>
  );
};

export default PlayerAvatar;
