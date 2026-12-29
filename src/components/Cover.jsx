import { useState } from "react";
import { web_logo } from "../assets";

// Project image. Shows the logo when the picture is missing or its link is dead.
const Cover = ({ src, alt = "", className = "", eager = false }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-panel ${className}`}>
        <img src={web_logo} alt={alt} className="h-1/2 max-h-40 object-contain" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-panel object-cover ${className}`}
    />
  );
};

export default Cover;
