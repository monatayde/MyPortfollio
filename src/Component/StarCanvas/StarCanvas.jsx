// import React, { useEffect, useRef } from "react";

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

//     /* ---------- Create Stars ---------- */
//     const stars = [];
//     for (let i = 0; i < 250; i++) {
//       stars.push({
//         x: Math.random() * canvas.width,
//         y: Math.random() * canvas.height,
//         r: Math.random() * 2 + 0.5,
//         alpha: Math.random() * 0.6 + 0.3,
//         blinkSpeed: Math.random() * 0.02 + 0.005,
//         increasing: Math.random() > 0.5,
//       });
//     }

//     /* ---------- Constellations ---------- */
//     const constellations = [
//       [
//         { x: 100, y: 200 },
//         { x: 180, y: 150 },
//         { x: 260, y: 180 },
//         { x: 300, y: 240 },
//       ],
//       [
//         { x: 500, y: 250 },
//         { x: 550, y: 200 },
//         { x: 600, y: 240 },
//       ],
//       [
//         { x: 150, y: canvas.height - 150 },
//         { x: 200, y: canvas.height - 220 },
//         { x: 260, y: canvas.height - 160 },
//       ],
//       [
//         { x: canvas.width / 2 - 80, y: canvas.height - 140 },
//         { x: canvas.width / 2, y: canvas.height - 200 },
//         { x: canvas.width / 2 + 80, y: canvas.height - 150 },
//       ],
//       [
//         { x: canvas.width - 200, y: canvas.height - 180 },
//         { x: canvas.width - 150, y: canvas.height - 240 },
//         { x: canvas.width - 100, y: canvas.height - 180 },
//       ],
//     ];

//     /* ---------- Draw Stars ---------- */
//     function drawStars() {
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
//     }

//     /* ---------- Draw Constellations ---------- */
//     function drawConstellations() {
//       ctx.lineWidth = 1.5;
//       ctx.strokeStyle = "rgba(255,255,255,0.35)";

//       constellations.forEach((points) => {
//         ctx.beginPath();
//         points.forEach((p, i) => {
//           if (i === 0) ctx.moveTo(p.x, p.y);
//           else ctx.lineTo(p.x, p.y);
//         });
//         ctx.stroke();

//         points.forEach((p) => {
//           ctx.beginPath();
//           ctx.fillStyle = "rgba(255,255,255,0.9)";
//           ctx.shadowBlur = 10;
//           ctx.shadowColor = "#fff";
//           ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
//           ctx.fill();
//         });
//       });
//     }

//     /* ---------- Animation ---------- */
//     const animate = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       drawStars();
//       drawConstellations();
//       requestAnimationFrame(animate);
//     };

//     animate();

//     return () => window.removeEventListener("resize", setSize);
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "absolute",
//         width: "100vw",
//         height: "100vh",
//         background: "#0b1a3a",
//         display: "block",
//       }}
//     ></canvas>
//   );
// };

// export default StarCanvas;


import React, { useEffect, useRef } from "react";

const StarCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setSize();
    window.addEventListener("resize", setSize);

    /* ------------------ CREATE STARS ------------------ */
    const stars = [];
    for (let i = 0; i < 260; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.7,
        alpha: Math.random() * 0.8 + 0.2,
        // blinkSpeed: Math.random() * 0.01 + 0.003,
        blinkSpeed: Math.random() * 0.025 + 0.01,
        increasing: Math.random() > 0.5,
      });
    }

    /* ------------------ DRAW CORNER CLOUDS (slow + soft) ------------------ */
    const drawCornerClouds = () => {
      const corners = [
        { x: 0, y: 0 },                                   // top-left
        { x: canvas.width, y: 0 },                        // top-right
        { x: 0, y: canvas.height },                       // bottom-left
        { x: canvas.width, y: canvas.height },            // bottom-right
      ];

      corners.forEach((c) => {
        const radius = 400; // big soft cloud

        const cloud = ctx.createRadialGradient(
          c.x, c.y, 0,
          c.x, c.y, radius
        );

        cloud.addColorStop(0, "rgba(255, 255, 255, 0.07)");
        cloud.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = cloud;
        ctx.beginPath();
        ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    /* ------------------ BACKGROUND GRADIENT ------------------ */
    const drawBackground = () => {
      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bg.addColorStop(0, "#0a1430");
      bg.addColorStop(1, "#1b244b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    /* ------------------ DRAW STARS ------------------ */
    const drawStars = () => {
      stars.forEach((s) => {
        s.alpha += s.increasing ? s.blinkSpeed : -s.blinkSpeed;
        // if (s.alpha >= 1) s.increasing = false;
        // if (s.alpha <= 0.2) s.increasing = true;
        if (s.alpha >= 1.2) s.increasing = false;   // brighter peak
if (s.alpha <= 0.05) s.increasing = true;  // darker low point


        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#fff";
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    /* ------------------ CONSTELLATIONS ------------------ */
    const constellations = [
      [{ x: 130, y: 180 }, { x: 200, y: 130 }, { x: 270, y: 180 }],
      [{ x: 480, y: 230 }, { x: 540, y: 170 }, { x: 600, y: 220 }],
      [{ x: canvas.width - 240, y: 150 }, { x: canvas.width - 180, y: 110 }, { x: canvas.width - 120, y: 170 }],
    ];

    const drawConstellations = () => {
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.20)";

      constellations.forEach((points) => {
        ctx.beginPath();
        points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();

        points.forEach((p) => {
          ctx.beginPath();
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#fff";
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    };

    /* ------------------ ANIMATION ------------------ */
    const animate = () => {
      drawBackground();
      drawCornerClouds();
      drawStars();
      drawConstellations();
      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", setSize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        display: "block",
      }}
    />
  );
};

export default StarCanvas;
