import React from "react";
import "./loadingpage.css";

export default function Loadingpage({ isExiting = false }) {
  return (
    <div
      className={`loader-page${isExiting ? ' loader-page--exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="loader-scene">

        {/* Ambient glow */}
        <div className="ambient-glow" />

        {/* Main blocks */}
        <div className="block block-a" />
        <div className="block block-b" />
        <div className="block block-c" />

        {/* Smaller floating blocks */}
        <div className="mini-block mini-1" />
        <div className="mini-block mini-2" />
        <div className="mini-block mini-3" />
        <div className="mini-block mini-4" />

        {/* Center pulse */}
        <div className="core">
          <div className="core-inner" />
        </div>

      </div>
    </div>
  );
}