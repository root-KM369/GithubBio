'use client';

import { useEffect, useRef, useState } from 'react';

export default function KE369Page() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchActive, setGlitchActive] = useState(false);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    // Random glitch effect
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.82) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 80);
      }
    }, 2500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(glitchInterval);
    };
  }, []);

  // Circuit board & data flow canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId;
    let particles = [];

    // Initialize particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 2 + 0.5,
        life: Math.random() * 200,
        maxLife: Math.random() * 200 + 100,
      });
    }

    const drawCircuitBoard = () => {
      // Dark fade background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gridSize = 60;
      const offsetX = (scrollY * 0.2) % gridSize;

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(0, 255, 136, 0.08)';
      ctx.lineWidth = 1;

      for (let x = -gridSize + offsetX; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Circuit nodes at grid intersections
      ctx.fillStyle = 'rgba(0, 255, 136, 0.15)';
      for (let x = offsetX; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update and draw particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        p.x = Math.max(0, Math.min(canvas.width, p.x));
        p.y = Math.max(0, Math.min(canvas.height, p.y));

        // Glow towards cursor
        const dx = mousePos.x - p.x;
        const dy = mousePos.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 200) {
          p.vx += (dx / distance) * 0.3;
          p.vy += (dy / distance) * 0.3;
        }

        // Friction
        p.vx *= 0.98;
        p.vy *= 0.98;

        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.6;
        ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Data trail
        ctx.strokeStyle = `rgba(0, 255, 136, ${alpha * 0.3})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5);
        ctx.stroke();

        if (p.life > p.maxLife) {
          particles[i] = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 2 + 0.5,
            life: 0,
            maxLife: Math.random() * 200 + 100,
          };
        }
      });

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < Math.min(i + 5, particles.length); j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.strokeStyle = `rgba(0, 255, 136, ${0.1 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(drawCircuitBoard);
    };

    drawCircuitBoard();

    return () => cancelAnimationFrame(animationId);
  }, [mousePos, scrollY]);

  const crypticTexts = [
    'NEURAL.INTERFACE.ACTIVE',
    'SYSTEM.ARCHITECTURE.MAPPED',
    'DATA.STREAM.INITIALIZED',
    'EXPLOITING.INFINITE.LOOP',
    'ENTROPY_REVERSED',
    'sudo access_granted',
    'QUANTUM.STATE.COLLAPSED',
    'FIREWALL.BYPASSED',
    'chmod 777 reality',
    'RUNNING.SIMULATION.V7',
  ];

  return (
    <div
      ref={containerRef}
      className="relative bg-black min-h-[600vh] overflow-hidden"
    >
      {/* Canvas circuit board background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        style={{
          filter: glitchActive
            ? 'brightness(1.3) saturate(1.5) hue-rotate(15deg)'
            : 'brightness(1)',
          transition: 'filter 0.06s',
        }}
      />

      {/* Scan line glitch effect */}
      {glitchActive && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255, 0, 150, 0.15), rgba(255, 0, 150, 0.15) 2px, transparent 2px, transparent 4px)',
              animation: 'scanlines 0.15s linear',
            }}
          />
          <div className="w-full h-full bg-gradient-to-r from-cyan-500 via-transparent to-red-500 opacity-20" />
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10">
        {/* Hero section */}
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            {/* Animated brackets */}
            <div className="font-mono text-[#00ff88] text-6xl opacity-40 mb-4 tracking-widest">
              {'>>'}
            </div>

            <h1
              className="font-mono text-[140px] font-bold tracking-[0.2em]"
              style={{
                color: '#00ff88',
                textShadow: `
                  0 0 15px rgba(0, 255, 136, 0.9),
                  0 0 30px rgba(0, 255, 136, 0.6),
                  0 0 50px rgba(0, 255, 136, 0.3),
                  ${glitchActive ? '4px 0 15px rgba(255, 0, 150, 0.8), -4px 0 15px rgba(0, 200, 255, 0.8)' : ''}
                `,
                transform: glitchActive ? 'skew(-2deg)' : 'none',
                letterSpacing: '0.15em',
              }}
            >
              ~KE369
            </h1>

            {/* Closing brackets */}
            <div className="font-mono text-[#00ff88] text-6xl opacity-40 mt-4 tracking-widest">
              {'<<'}
            </div>

            {/* Animated cursor */}
            <p className="font-mono text-[#00ff88] text-lg mt-8 opacity-60 tracking-widest">
              {crypticTexts[Math.floor(scrollY / 300) % crypticTexts.length]}
              <span
                className="inline-block w-2 h-6 ml-1 bg-[#00ff88] opacity-80"
                style={{ animation: 'blink 0.8s infinite' }}
              />
            </p>
          </div>
        </div>

        {/* Infinite tech sections */}
        {[...Array(25)].map((_, index) => {
          const pulseIntensity = Math.sin(scrollY * 0.01 + index) * 0.4 + 0.6;
          const rotation = (scrollY * 0.08 + index * 25) % 360;

          return (
            <div
              key={index}
              className="min-h-screen flex items-center justify-center relative"
              style={{
                opacity: 0.4 + Math.sin(scrollY * 0.005 + index) * 0.3,
              }}
            >
              <div className="relative w-full h-screen flex items-center justify-center">
                {/* Hexagonal tech pattern */}
                <div
                  className="relative"
                  style={{
                    transform: `rotate(${rotation}deg) scale(${pulseIntensity})`,
                    transition: 'transform 0.1s ease-out',
                  }}
                >
                  {/* Central hexagon */}
                  <svg
                    viewBox="0 0 300 300"
                    className="w-[300px] h-[300px]"
                    style={{
                      filter: `drop-shadow(0 0 ${20 * pulseIntensity}px rgba(0, 255, 136, ${pulseIntensity}))`,
                    }}
                  >
                    {/* Main hexagon */}
                    <polygon
                      points="150,10 250,70 250,190 150,250 50,190 50,70"
                      fill="none"
                      stroke="rgba(0, 255, 136, 0.3)"
                      strokeWidth="2"
                    />
                    {/* Inner hexagon 1 */}
                    <polygon
                      points="150,50 220,100 220,160 150,210 80,160 80,100"
                      fill="none"
                      stroke="rgba(0, 255, 136, 0.5)"
                      strokeWidth="1.5"
                    />
                    {/* Inner hexagon 2 */}
                    <polygon
                      points="150,90 190,130 190,170 150,190 110,170 110,130"
                      fill="none"
                      stroke="rgba(0, 255, 136, 0.7)"
                      strokeWidth="1"
                    />
                    {/* Center dot */}
                    <circle
                      cx="150"
                      cy="150"
                      r="8"
                      fill="rgba(0, 255, 136, 0.9)"
                    />
                  </svg>

                  {/* Orbiting tech nodes */}
                  {[...Array(8)].map((_, i) => {
                    const angle =
                      (i * 45 + scrollY * 1.2 + index * 30) * (Math.PI / 180);
                    const distance = 200;
                    const nodeX = Math.cos(angle) * distance;
                    const nodeY = Math.sin(angle) * distance;

                    return (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-[#00ff88] rounded-full"
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) translate(${nodeX}px, ${nodeY}px)`,
                          boxShadow: `0 0 ${12 * pulseIntensity}px rgba(0, 255, 136, ${pulseIntensity})`,
                        }}
                      />
                    );
                  })}
                </div>

                {/* Data text label */}
                <div
                  className="absolute text-center"
                  style={{
                    transform: `rotate(-${rotation}deg)`,
                  }}
                >
                  <p className="font-mono text-[#00ff88] text-xs opacity-40 tracking-wider">
                    {`[ LAYER_${String(index + 1).padStart(2, '0')} ]`}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Terminal style bottom section */}
        <div className="min-h-screen flex items-center justify-center relative">
          <div className="text-center max-w-2xl mx-auto px-6">
            <div className="border-2 border-[#00ff88] border-opacity-40 p-8 backdrop-blur-sm">
              <p className="font-mono text-[#00ff88] text-lg mb-4 opacity-60">
                ACCESSING_INFINITE_RECURSION
              </p>
              <p className="font-mono text-[#00ff88] text-sm opacity-40 mb-6">
                SYSTEM_INTEGRITY: [████████████████] 100%
              </p>
              <p className="font-mono text-[#00ff88] text-xs opacity-30 leading-relaxed">
                THE_LOOP_CONTINUES...
                <br />
                DATA_FLOWS_ETERNAL...
                <br />
                REALITY_COMPILES...
              </p>
              <div className="mt-8 h-0.5 bg-gradient-to-r from-transparent via-[#00ff88] to-transparent opacity-30" />
              <p className="font-mono text-[#00ff88] text-xs mt-8 opacity-20">
                SCROLL UP TO ESCAPE THE SYSTEM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mouse tracker glow */}
      <div
        className="fixed pointer-events-none z-20 mix-blend-screen"
        style={{
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          width: '400px',
          height: '400px',
          background:
            'radial-gradient(circle, rgba(0, 255, 136, 0.08) 0%, transparent 70%)',
          transition:
            'left 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      <style jsx global>{`
        @keyframes blink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }

        @keyframes scanlines {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(4px);
          }
        }

        body {
          cursor: crosshair;
          background: #000;
        }

        ::selection {
          background: rgba(0, 255, 136, 0.4);
          color: #00ff88;
        }
      `}</style>
    </div>
  );
}
