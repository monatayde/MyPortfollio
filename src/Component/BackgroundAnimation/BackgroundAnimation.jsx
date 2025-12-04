import React from "react";
import "./BackgroundAnimation.css";

export default function BackgroundAnimation() {
  return (
    <div className="night-container">
      <div className="stars"></div>
      <div className="twinkle"></div>

      {/* Paper planes */}
      <img src="/paperplane.png" className="plane plane1" alt="" />
      <img src="/paperplane.png" className="plane plane2" alt="" />
      <img src="/paperplane.png" className="plane plane3" alt="" />
      <img src="/paperplane.png" className="plane plane4" alt="" />
    </div>
  );
}
