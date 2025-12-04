// import React, { useState, useEffect, useRef } from "react";

// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

//   * {
//     margin: 0;
//     padding: 0;
//     box-sizing: border-box;
//   }

//   body {
//     font-family: 'Poppins', sans-serif;
//   }

//   .star-canvas {
//     position: fixed;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     z-index: -10;
//   }

//   .portfolio-container {
//     position: relative;
//     z-index: 10;
//     min-height: 100vh;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     padding: 5rem 1rem;
//   }

//   .mode-toggle {
//     position: fixed;
//     top: 1.5rem;
//     right: 2rem;
//     display: flex;
//     align-items: center;
//     gap: 0.75rem;
//     color: white;
//     z-index: 20;
//     font-size: 0.875rem;
//   }

//   .toggle-switch {
//     position: relative;
//     display: inline-block;
//     width: 3.5rem;
//     height: 1.75rem;
//     cursor: pointer;
//   }

//   .toggle-input {
//     opacity: 0;
//     width: 0;
//     height: 0;
//   }

//   .toggle-slider {
//     position: absolute;
//     inset: 0;
//     border-radius: 9999px;
//     transition: all 0.3s;
//     background-color: #9ca3af;
//   }

//   .toggle-input:checked + .toggle-slider {
//     background-color: #eab308;
//   }

//   .toggle-knob {
//     position: absolute;
//     top: 0.25rem;
//     left: 0.25rem;
//     width: 1.25rem;
//     height: 1.25rem;
//     background-color: white;
//     border-radius: 50%;
//     transition: transform 0.3s;
//   }

//   .toggle-input:checked ~ .toggle-knob {
//     transform: translateX(1.75rem);
//   }

//   .wooden-container {
//     position: relative;
//     width: 100%;
//     max-width: 48rem;
//   }

//   .home-label {
//     position: absolute;
//     top: -2rem;
//     left: 2rem;
//     background: linear-gradient(to bottom, #b45309, #78350f);
//     color: #fef3c7;
//     padding: 0.5rem 1.5rem;
//     border-radius: 0.75rem 0.75rem 0 0;
//     border: 4px solid #451a03;
//     box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
//     font-size: 1.125rem;
//     font-weight: 600;
//   }

//   .wooden-box {
//     position: relative;
//     border-radius: 1.5rem;
//     overflow: hidden;
//     box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
//   }

//   .wooden-frame {
//     position: absolute;
//     inset: 0;
//     border-radius: 1.5rem;
//     background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 50%, #450a0a 100%);
//     padding: 1rem;
//   }

//   .screen-area {
//     width: 100%;
//     height: 100%;
//     border-radius: 1rem;
//     background: linear-gradient(135deg, #57534e 0%, #78716c 50%, #57534e 100%);
//     box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.3);
//   }

//   .content-area {
//     position: relative;
//     padding: 4rem;
//     text-align: center;
//   }

//   .greeting {
//     font-size: 2.25rem;
//     font-weight: 700;
//     color: #fef3c7;
//     margin-bottom: 0.5rem;
//   }

//   .name {
//     font-size: 3rem;
//     font-weight: 700;
//     color: #fde68a;
//     margin-bottom: 0.75rem;
//   }

//   .role {
//     font-size: 1.25rem;
//     color: #fef3c7;
//     opacity: 0.9;
//     margin-bottom: 3rem;
//   }

//   .menu-icons {
//     display: flex;
//     justify-content: center;
//     gap: 1.5rem;
//   }

//   .menu-item {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//   }

//   .icon-circle {
//     width: 5rem;
//     height: 5rem;
//     border-radius: 50%;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     font-size: 2.25rem;
//     box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
//     border: 4px solid #78350f;
//     cursor: pointer;
//     transition: transform 0.3s;
//   }

//   .icon-circle:hover {
//     transform: scale(1.1);
//   }

//   .icon-about { background-color: #fdba74; }
//   .icon-work { background-color: #86efac; }
//   .icon-links { background-color: #fef08a; }
//   .icon-faq { background-color: #fef9c3; }
//   .icon-contact { background-color: #bfdbfe; }

//   .icon-label {
//     margin-top: 0.5rem;
//     color: #fef3c7;
//     font-size: 0.875rem;
//     font-weight: 500;
//   }

//   .ufo-character {
//     position: absolute;
//     bottom: -4rem;
//     right: -3rem;
//     font-size: 6rem;
//     animation: bounce 2s infinite;
//   }

//   @keyframes bounce {
//     0%, 100% { transform: translateY(0); }
//     50% { transform: translateY(-20px); }
//   }

//   .footer {
//     position: fixed;
//     bottom: 1.5rem;
//     left: 1.5rem;
//     color: #fef3c7;
//     font-size: 0.875rem;
//     display: flex;
//     align-items: center;
//     gap: 1rem;
//   }

//   .social-icons {
//     display: flex;
//     gap: 0.75rem;
//   }

//   .social-icon {
//     width: 2rem;
//     height: 2rem;
//     background-color: #78350f;
//     border-radius: 50%;
//   }
// `;

// const StarCanvas = () => {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     const setSize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };

//     setSize();
//     window.addEventListener("resize", setSize);

//     const stars = [];
//     for (let i = 0; i < 260; i++) {
//       stars.push({
//         x: Math.random() * canvas.width,
//         y: Math.random() * canvas.height,
//         r: Math.random() * 2 + 0.7,
//         alpha: Math.random() * 0.8 + 0.2,
//         blinkSpeed: Math.random() * 0.01 + 0.003,
//         increasing: Math.random() > 0.5,
//       });
//     }

//     const drawCornerClouds = () => {
//       const corners = [
//         { x: 0, y: 0 },
//         { x: canvas.width, y: 0 },
//         { x: 0, y: canvas.height },
//         { x: canvas.width, y: canvas.height },
//       ];

//       corners.forEach((c) => {
//         const radius = 400;
//         const cloud = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, radius);
//         cloud.addColorStop(0, "rgba(255, 255, 255, 0.07)");
//         cloud.addColorStop(1, "rgba(0,0,0,0)");
//         ctx.fillStyle = cloud;
//         ctx.beginPath();
//         ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
//         ctx.fill();
//       });
//     };

//     const drawBackground = () => {
//       const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
//       bg.addColorStop(0, "#0a1430");
//       bg.addColorStop(1, "#1b244b");
//       ctx.fillStyle = bg;
//       ctx.fillRect(0, 0, canvas.width, canvas.height);
//     };

//     const drawStars = () => {
//       stars.forEach((s) => {
//         s.alpha += s.increasing ? s.blinkSpeed : -s.blinkSpeed;
//         if (s.alpha >= 1) s.increasing = false;
//         if (s.alpha <= 0.2) s.increasing = true;

//         ctx.beginPath();
//         ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
//         ctx.shadowBlur = 8;
//         ctx.shadowColor = "#fff";
//         ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
//         ctx.fill();
//       });
//     };

//     const constellations = [
//       [{ x: 130, y: 180 }, { x: 200, y: 130 }, { x: 270, y: 180 }],
//       [{ x: 480, y: 230 }, { x: 540, y: 170 }, { x: 600, y: 220 }],
//     ];

//     const drawConstellations = () => {
//       ctx.lineWidth = 1;
//       ctx.strokeStyle = "rgba(255,255,255,0.20)";

//       constellations.forEach((points) => {
//         ctx.beginPath();
//         points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
//         ctx.stroke();

//         points.forEach((p) => {
//           ctx.beginPath();
//           ctx.fillStyle = "rgba(255,255,255,0.9)";
//           ctx.shadowBlur = 8;
//           ctx.shadowColor = "#fff";
//           ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
//           ctx.fill();
//         });
//       });
//     };

//     const animate = () => {
//       drawBackground();
//       drawCornerClouds();
//       drawStars();
//       drawConstellations();
//       requestAnimationFrame(animate);
//     };

//     animate();

//     return () => window.removeEventListener("resize", setSize);
//   }, []);

//   return <canvas ref={canvasRef} className="star-canvas" />;
// };

// const PortfolioPage = () => {
//   const [darkMode, setDarkMode] = useState(true);

//   return (
//     <>
//       <style>{styles}</style>
//       <div className="portfolio-container">
//         <StarCanvas />
        
//         {/* Mode Toggle */}
//         <div className="mode-toggle">
//           <span>☀️ light mode</span>
//           <label className="toggle-switch">
//             <input
//               type="checkbox"
//               checked={darkMode}
//               onChange={() => setDarkMode(!darkMode)}
//               className="toggle-input"
//             />
//             <span className="toggle-slider" />
//             <span className="toggle-knob" />
//           </label>
//           <span>🌙 dark mode</span>
//         </div>

//         {/* Wooden Box */}
//         <div className="wooden-container">
//           <div className="home-label">
//             <span>home ⚡</span>
//           </div>

//           <div className="wooden-box">
//             <div className="wooden-frame">
//               <div className="screen-area" />
//             </div>

//             <div className="content-area">
//               <h1 className="greeting">Greetings, Traveler!</h1>
//               <h2 className="name">✨[Your Name]✨</h2>
//               <p className="role">digital artisan & dream weaver</p>

//               <div className="menu-icons">
//                 {[
//                   { icon: '📄', label: 'about', className: 'icon-about' },
//                   { icon: '🎨', label: 'work', className: 'icon-work' },
//                   { icon: '🔗', label: 'links', className: 'icon-links' },
//                   { icon: '❓', label: 'faq', className: 'icon-faq' },
//                   { icon: '📦', label: 'contact', className: 'icon-contact' },
//                 ].map((item, i) => (
//                   <div key={i} className="menu-item">
//                     <div className={`icon-circle ${item.className}`}>
//                       {item.icon}
//                     </div>
//                     <span className="icon-label">{item.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="ufo-character">🛸</div>
//         </div>

//         {/* Footer */}
//         <div className="footer">
//           <span>© 2024 Your Name's Curious Creations</span>
//           <div className="social-icons">
//             <div className="social-icon" />
//             <div className="social-icon" />
//             <div className="social-icon" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PortfolioPage;

import React, { useState } from "react";
// import StarCanvas from "../StarCanvas/StarCanvas";
import StarCanvas from "./StarCanvas/StarCanvas";
import "./PortfolioPage.css";
// import UFO from "/UFO.png"; // Put UFO.png inside public folder

import UFO from "../assets/images/UFO.png";

const PortfolioPage = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <>
      <div className="portfolio-container">
        <StarCanvas />

        {/* Mode Toggle */}
        <div className="mode-toggle">
          <span>☀️ light mode</span>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="toggle-input"
            />
            <span className="toggle-slider" />
            <span className="toggle-knob" />
          </label>
          <span>🌙 dark mode</span>
        </div>

        {/* Wooden Box */}
        <div className="wooden-container">
          <div className="home-label">
            <span>home ⚡</span>
          </div>

          <div className="wooden-box">
            <div className="wooden-frame">
              <div className="screen-area" />
            </div>

            <div className="content-area">
              <h1 className="greeting">Greetings, Traveler!</h1>
              <h2 className="name">✨Monika✨</h2>
              <p className="role">digital artisan & dream weaver</p>

              <div className="menu-icons">
                {[
                  { icon: "📄", label: "about", className: "icon-about" },
                  { icon: "🎨", label: "work", className: "icon-work" },
                  { icon: "🔗", label: "links", className: "icon-links" },
                  { icon: "❓", label: "faq", className: "icon-faq" },
                  { icon: "📦", label: "contact", className: "icon-contact" },
                ].map((item, i) => (
                  <div key={i} className="menu-item">
                    <div className={`icon-circle ${item.className}`}>
                      {item.icon}
                    </div>
                    <span className="icon-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <img src={UFO} className="ufo-character" alt="UFO" />
        </div>

        {/* Footer */}
        <div className="footer">
          <span>© 2024 Monika's Curious Creations</span>
          <div className="social-icons">
            <div className="social-icon" />
            <div className="social-icon" />
            <div className="social-icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default PortfolioPage;
