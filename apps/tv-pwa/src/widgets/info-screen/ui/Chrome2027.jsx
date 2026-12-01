import { Box } from '@mantine/core';

export const Chrome2027 = () => {
  return (
    <Box
      style={{
        position: 'absolute',
        top: '5%', // Чуть отступим от верхнего края
        left: 0,
        width: '100vw',
        height: '20vh',
        zIndex: 0, // Позади часов, но поверх фона
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 400"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chrome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#111111" />
            <stop offset="20%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#333333" />
            <stop offset="60%" stopColor="#aaaaaa" />
            <stop offset="80%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>

          <filter id="bevel" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="3" dy="5" stdDeviation="2" floodColor="#000" floodOpacity="0.8"/>
            <feDropShadow dx="-1" dy="-1" stdDeviation="1" floodColor="#fff" floodOpacity="0.5"/>
          </filter>

          <style>{`
            .text-main {
              font-family: 'Arial Black', Impact, sans-serif;
              font-size: 200px;
              font-weight: 900;
              fill: url(#chrome);
              filter: url(#bevel);
            }
            .glitch-red {
              font-family: 'Arial Black', Impact, sans-serif;
              font-size: 200px;
              font-weight: 900;
              fill: #ff0000;
              mix-blend-mode: screen;
              animation: glitchRed 3s infinite;
            }
            .glitch-green {
              font-family: 'Arial Black', Impact, sans-serif;
              font-size: 200px;
              font-weight: 900;
              fill: #00ff00;
              mix-blend-mode: screen;
              animation: glitchGreen 3s infinite;
            }
            @keyframes glitchRed {
              0%, 90%, 100% { transform: translate(0, 0); opacity: 0; }
              92% { transform: translate(-8px, 4px); opacity: 0.8; }
              94% { transform: translate(5px, -2px); opacity: 0.6; }
              96% { transform: translate(-3px, 0); opacity: 0.9; }
            }
            @keyframes glitchGreen {
              0%, 90%, 100% { transform: translate(0, 0); opacity: 0; }
              92% { transform: translate(8px, -4px); opacity: 0.8; }
              94% { transform: translate(-5px, 2px); opacity: 0.6; }
              96% { transform: translate(3px, 0); opacity: 0.9; }
            }
          `}</style>
        </defs>

        <g transform="translate(500, 200)">
          <text className="glitch-red" textAnchor="middle" dominantBaseline="middle">2027</text>
          <text className="glitch-green" textAnchor="middle" dominantBaseline="middle">2027</text>
          <text className="text-main" textAnchor="middle" dominantBaseline="middle">2027</text>
        </g>
      </svg>
    </Box>
  );
};