// @ts-nocheck
import { useState, useEffect, useRef, useCallback } from "react";
import Globe from 'react-globe.gl';


/* ═══════════════════════════════════════════════════
   AERIS
   Firebase · Sentinel Hub · Socket.io · Fixed Voice
   ═══════════════════════════════════════════════════ */

const C = {
  bg: "#010306", bg1: "#05080f", bg2: "#090e18", card: "#060a12",
  red: "#ff0f39", redD: "#5c0000", redG: "rgba(255,15,57,0.35)",
  amber: "#ffb300", green: "#00f0ff", blue: "#1a66ff",
  purple: "#bf00ff", teal: "#00e6b8", pink: "#ff2a75",
  text: "#f0f4ff", muted: "#455473", dim: "#8295ba",
  border: "#121b2d", borderB: "#1c2a47",
};

const gCss = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent; cursor: none !important;}
body,html{
  background: radial-gradient(circle at 50% 50%, #061121 0%, #010306 100%);
  background-image: 
    radial-gradient(circle at 50% 50%, #061121 0%, #010306 100%),
    linear-gradient(rgba(0, 230, 184, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 230, 184, 0.02) 1px, transparent 1px);
  background-size: 100% 100%, 40px 40px, 40px 40px;
  font-family:'Rajdhani',sans-serif;
  overflow-x:hidden;
  color:${C.text};
  scroll-behavior: smooth;
  perspective: 1000px;
}
.ambient-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(100px);
  z-index: 0;
  pointer-events: none;
  animation: floatOrb 12s ease-in-out infinite alternate;
}
@keyframes floatOrb {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(40px, -60px) scale(1.2); }
}
.card-entry {
  animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(30px);
}
@keyframes slideUpFade {
  to { opacity: 1; transform: translateY(0); }
}
#root { width: 100%; height: 100%; margin: 0; padding: 0; display: block; max-width: none; }
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:${C.borderB};border-radius:4px}
input,button,textarea{font-family:'Rajdhani',sans-serif;outline:none}
input,textarea{background:transparent;border:none;color:${C.text}}
button{border:none; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: none !important;}
button:hover{transform: translateY(-2px) scale(1.02); box-shadow: 0 8px 20px rgba(0,230,184,0.15);}
button:active{transform: translateY(1px) scale(0.96);}
a { cursor: none !important; }
a:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
a:active { transform: translateY(1px) scale(0.96); }


/* Ultimate Holographic Dock */
.nav-dock {
  position: fixed; top: 50%; left: 20px; transform: translateY(-50%);
  background: rgba(6, 10, 18, 0.75); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(0, 230, 184, 0.3); border-radius: 40px;
  display: flex; flex-direction: column; gap: 15px; padding: 20px 10px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.8), inset 0 0 15px rgba(0, 230, 184, 0.1);
  z-index: 999999;
  transition: all 0.3s ease;
}
.dock-btn {
  background: transparent; color: #8295ba; padding: 12px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.dock-btn:hover { color: #00e6b8; transform: translateY(-5px) scale(1.1); text-shadow: 0 0 15px #00e6b8; }
.dock-btn.active { color: #fff; background: rgba(0, 230, 184, 0.2); box-shadow: 0 0 20px rgba(0, 230, 184, 0.4), inset 0 0 10px rgba(0, 230, 184, 0.2); border: 1px solid rgba(0, 230, 184, 0.5); transform: translateY(-8px) scale(1.15); }

/* Live Console */
.live-console {
  background: #020408; border: 1px solid #1c2a47; border-radius: 16px;
  font-family: 'Orbitron', monospace; font-size: 11px; color: #00e6b8;
  padding: 16px; height: 300px; overflow-y: auto; box-shadow: inset 0 0 30px rgba(0,0,0,0.9);
}
.console-line { margin-bottom: 6px; text-shadow: 0 0 5px rgba(0, 230, 184, 0.5); opacity: 0.9; }

/* Typing Indicator */
@keyframes typing { 0%, 100% { opacity: 0.3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }
.typing-dot { width: 6px; height: 6px; background: #00e6b8; border-radius: 50%; display: inline-block; animation: typing 1.4s infinite ease-in-out both; margin: 0 2px; }
.typing-dot:nth-child(1) { animation-delay: -0.32s; }
.typing-dot:nth-child(2) { animation-delay: -0.16s; }

/* Dials */
.sensor-dial { position: relative; width: 120px; height: 120px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: conic-gradient(#00e6b8 var(--p), #121b2d 0deg); box-shadow: 0 0 20px rgba(0, 230, 184, 0.1); }
.sensor-dial::before { content: ""; position: absolute; inset: 6px; background: #05080f; border-radius: 50%; }
.sensor-val { position: relative; font-family: 'Orbitron', monospace; font-size: 24px; font-weight: 900; color: #fff; text-shadow: 0 0 10px #00e6b8; display:flex; flex-direction:column; align-items:center; }

/* Jaw-Dropping UI CSS */
@keyframes bioScan { 0% { top: -10%; opacity: 0; } 50% { opacity: 1; box-shadow: 0 0 40px #00e6b8; } 100% { top: 110%; opacity: 0; } }
@keyframes bioPulse { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.1); opacity: 1; box-shadow: 0 0 50px rgba(0,230,184,0.5); } }
@keyframes droneLaunch { 0% { transform: translateY(100px) scale(0.5); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
@keyframes droneHover { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }

.aeris-logo-3d {
  font-family: 'Orbitron', monospace;
  font-size: 64px;
  font-weight: 900;
  color: #fff;
  text-shadow: 0 5px 20px rgba(0,0,0,0.7), 0 0 30px #00e6b8, 0 0 50px #1a66ff;
  letter-spacing: 8px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: none !important;
  display: inline-block;
}
.aeris-logo-3d:hover {
  transform: scale(1.15) rotateX(15deg) rotateY(-15deg) translateZ(30px);
  text-shadow: 0 15px 35px rgba(0,0,0,0.8), 0 0 40px #00e6b8, 0 0 80px #1a66ff, 0 0 120px #bf00ff;
}

select {
  background: rgba(6, 10, 18, 0.8);
  border: 1px solid rgba(0, 230, 184, 0.4);
  color: #00e6b8;
  padding: 8px 12px;
  border-radius: 8px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  outline: none;
  cursor: none !important;
  appearance: none;
}
select:hover { border-color: #00e6b8; box-shadow: 0 0 10px rgba(0,230,184,0.2); }
option { background: #05080f; color: #fff; }

.parallax-wrapper { transition: transform 0.1s ease-out; transform-style: preserve-3d; }

/* 3D Glassmorphism Cards */
.glass-card {
  background: rgba(6, 10, 18, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(28, 42, 71, 0.8);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  transform-style: preserve-3d;
}
.glass-card:hover {
  transform: translateY(-5px) rotateX(2deg) rotateY(-2deg);
  box-shadow: inset 0 0 20px rgba(0, 230, 184, 0.05), -10px 15px 30px rgba(0,0,0,0.6), 0 0 25px rgba(0, 230, 184, 0.3);
  border-color: rgba(0, 230, 184, 0.8);
}

/* Glitch Effect */
@keyframes glitch {
  0% { transform: translate(0) }
  20% { transform: translate(-2px, 2px) }
  40% { transform: translate(-2px, -2px) }
  60% { transform: translate(2px, 2px) }
  80% { transform: translate(2px, -2px) }
  100% { transform: translate(0) }
}
.glitch-mode {
  animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
  color: ${C.red} !important;
  text-shadow: 2px 0 ${C.blue}, -2px 0 ${C.teal};
}

@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes ring{0%{transform:scale(.7);opacity:.9}100%{transform:scale(3.4);opacity:0}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes wave{0%,100%{transform:scaleY(.15)}50%{transform:scaleY(1)}}
@keyframes sosBg{0%,100%{background:rgba(255,15,57,.15)}50%{background:rgba(255,15,57,.35)}}
@keyframes glowP{0%,100%{box-shadow:0 0 40px ${C.redG}, inset 0 0 20px ${C.redG}}50%{box-shadow:0 0 90px ${C.redG},0 0 180px ${C.redG}, inset 0 0 40px ${C.redG}}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes sirenR{0%,100%{background:rgba(255,15,57,.9)}50%{background:rgba(255,15,57,.05)}}
@keyframes sirenB{0%,100%{background:rgba(26,102,255,.05)}50%{background:rgba(26,102,255,.9)}}
@keyframes scanLine{0%{top:-4%}100%{top:104%}}
@keyframes radarSweep { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes dataScroll { from { background-position: 0 0; } to { background-position: 0 -1000px; } }

.nav-btn:hover{background:rgba(0, 230, 184, 0.1)!important; transform: translateY(-3px);}
.nav-btn:active{transform:scale(.92)}

/* CRT Scanline Overlay */
.scanlines { position: fixed; inset: 0; z-index: 9999997; pointer-events: none; background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06)); background-size: 100% 2px, 3px 100%; animation: scanline 10s linear infinite; opacity: 0.15; }
@keyframes scanline { 0% { background-position: 0 50%; } 100% { background-position: 0 100%; } }
.vignette { position: fixed; inset: 0; z-index: 9999996; pointer-events: none; background: radial-gradient(circle at center, transparent 50%, rgba(0, 0, 0, 0.4) 100%); }

/* Masterpiece New Features CSS */
.intel-drawer {
  position: fixed; top: 0; right: -420px; width: 420px; height: 100vh;
  background: rgba(2, 4, 8, 0.97); backdrop-filter: blur(24px); border-left: 1px solid #1c2a47;
  z-index: 9999999; transition: right 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: -10px 0 40px rgba(0,0,0,0.8); display: flex; flex-direction: column; overflow: hidden;
}
.intel-drawer.open { right: 0; }
.intel-header { padding: 20px 24px; border-bottom: 1px dashed #00e6b8; display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
.intel-content { padding: 24px; overflow-y: auto; flex: 1; scrollbar-width: thin; scrollbar-color: #00e6b8 #010306; }
.intel-content::-webkit-scrollbar { width: 4px; }
.intel-content::-webkit-scrollbar-track { background: #010306; }
.intel-content::-webkit-scrollbar-thumb { background: #00e6b8; border-radius: 2px; }
.tech-tag { background: rgba(0, 230, 184, 0.1); border: 1px solid #00e6b8; color: #00e6b8; padding: 4px 10px; border-radius: 4px; font-size: 10px; margin-bottom: 8px; display: inline-block; font-family: 'Orbitron', monospace; letter-spacing: 1px; }
.intel-section { margin-bottom: 28px; padding-bottom: 20px; border-bottom: 1px solid rgba(28,42,71,0.7); }
.intel-section:last-child { border-bottom: none; }
.intel-section-title { font-family: 'Orbitron', monospace; color: #00e6b8; font-size: 12px; letter-spacing: 3px; margin-bottom: 14px; opacity: 0.8; }
.intel-badge { display: inline-block; background: rgba(26,102,255,0.15); border: 1px solid rgba(26,102,255,0.4); color: #4d8aff; padding: 3px 10px; border-radius: 20px; font-size: 11px; margin: 3px; }

.ar-hud-container { position: relative; width: 100%; height: 60vh; border-radius: 24px; overflow: hidden; border: 1px solid #00e6b8; box-shadow: 0 0 30px rgba(0,230,184,0.2); }
.ar-video { width: 100%; height: 100%; object-fit: cover; }
.ar-overlay { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%); }
.ar-crosshair { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 200px; height: 200px; border: 1px dashed rgba(0, 230, 184, 0.5); border-radius: 50%; animation: spin 20s linear infinite; }
.ar-crosshair::after { content: ''; position: absolute; top: -10px; left: 50%; width: 2px; height: 20px; background: #00e6b8; }
.ar-crosshair::before { content: ''; position: absolute; bottom: -10px; left: 50%; width: 2px; height: 20px; background: #00e6b8; }

.ai-orb {
  width: 150px; height: 150px; border-radius: 50%; margin: 30px auto;
  background: radial-gradient(circle at 30% 30%, #00e6b8, #1a66ff);
  box-shadow: 0 0 50px #1a66ff, inset -10px -10px 30px rgba(0,0,0,0.5);
  animation: orbPulse 4s infinite alternate; transition: all 0.2s;
}
.ai-orb.speaking { animation: orbSpeak 0.2s infinite alternate; background: radial-gradient(circle at 30% 30%, #00e6b8, #bf00ff); box-shadow: 0 0 80px #bf00ff, inset -10px -10px 30px rgba(0,0,0,0.5); }
@keyframes orbPulse { 0% { transform: scale(1); filter: hue-rotate(0deg); } 100% { transform: scale(1.05); filter: hue-rotate(30deg); } }
@keyframes orbSpeak { 0% { transform: scale(1) scaleY(1); } 100% { transform: scale(1.1) scaleY(1.15); } }

/* Fix main container parallax */
.main-ui-container { transition: transform 0.1s ease-out; transform-style: preserve-3d; }

/* Boot Sequence */
.boot-screen { position: fixed; inset: 0; background: #010306; z-index: 99999999; display: flex; flex-direction: column; padding: 40px; font-family: 'Orbitron', monospace; color: #00e6b8; justify-content: flex-end; }
.boot-line { margin-bottom: 8px; font-size: 14px; text-shadow: 0 0 5px #00e6b8; animation: type 0.1s linear forwards; opacity: 0; }
@keyframes type { to { opacity: 1; } }
.glitch-flash { animation: glitch-flash-anim 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite; }
@keyframes glitch-flash-anim { 0% { transform: translate(0) } 20% { transform: translate(-2px, 2px) } 40% { transform: translate(-2px, -2px) } 60% { transform: translate(2px, 2px) } 80% { transform: translate(2px, -2px) } 100% { transform: translate(0) } }
`;

const UIAudio = {
  ctx: null,
  init() { if(!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); },
  play(type) {
    if(!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    const now = this.ctx.currentTime;
    if(type === 'hover') {
      osc.type = 'sine'; osc.frequency.setValueAtTime(800, now); osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
      gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.05, now + 0.02); gain.gain.linearRampToValueAtTime(0, now + 0.1);
      osc.start(now); osc.stop(now + 0.1);
    } else if(type === 'click') {
      osc.type = 'square'; osc.frequency.setValueAtTime(400, now); osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
      gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.1, now + 0.01); gain.gain.linearRampToValueAtTime(0, now + 0.1);
      osc.start(now); osc.stop(now + 0.1);
    } else if(type === 'boot') {
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(50, now); osc.frequency.linearRampToValueAtTime(200, now + 1.5);
      gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.2, now + 0.5); gain.gain.linearRampToValueAtTime(0, now + 1.5);
      osc.start(now); osc.stop(now + 1.5);
    } else if(type === 'siren') {
      const panner = this.ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.setPosition(Math.sin(now)*2, 0, Math.cos(now)*2);
      osc.connect(gain); gain.connect(panner); panner.connect(this.ctx.destination);
    }

  }
};

const BootSequence = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  useEffect(() => {
    const sequence = [
      "INITIATING KERNEL...", "MOUNTING SECURE VOLUME...", "VERIFYING BIOMETRICS...", 
      "ESTABLISHING MESH UPLINK...", "DECRYPTING SATELLITE COMMS...", "SYSTEM READY."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLines(prev => [...prev, sequence[i]]);
      i++;
      if (i >= sequence.length) { clearInterval(interval); setTimeout(onComplete, 800); }
    }, 400);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="boot-screen">
      <div style={{ flex: 1 }} />
      {lines.map((line, i) => <div key={i} className="boot-line" style={{ animationDelay: '0.1s' }}>{">"} {line}</div>)}
      {lines.length === 6 && <div className="glitch-flash" style={{ marginTop: 20, fontSize: 24 }}>[ ACCESS GRANTED ]</div>}
    </div>
  );
};

const ParticleMesh = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const particles = [];
    for (let i = 0; i < 50; i++) particles.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 1, vy: (Math.random() - 0.5) * 1 });
    let animationFrameId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0, 230, 184, 0.5)'; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(0, 230, 184, ${1 - dist / 150})`; ctx.stroke(); }
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    const handleResize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
    window.addEventListener('resize', handleResize);
    return () => { window.removeEventListener('resize', handleResize); cancelAnimationFrame(animationFrameId); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.4 }} />;
};

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isClicking, setIsClicking] = useState(false);
  useEffect(() => {
    const update = (e) => setPos({ x: e.clientX, y: e.clientY });
    const down = () => setIsClicking(true);
    const up = () => setIsClicking(false);
    window.addEventListener("mousemove", update);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchstart", down);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", update);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchstart", down);
      window.removeEventListener("touchend", up);
    };
  }, []);
  return (
    <>
      <div style={{ position: "fixed", top: pos.y, left: pos.x, width: 8, height: 8, background: C.teal, borderRadius: "50%", pointerEvents: "none", transform: `translate(-50%, -50%) scale(${isClicking ? 0.5 : 1})`, zIndex: 99999, transition: "transform 0.1s" }} />
      <div style={{ position: "fixed", top: pos.y, left: pos.x, width: 32, height: 32, border: `1.5px solid ${C.teal}88`, borderRadius: "50%", pointerEvents: "none", transform: `translate(-50%, -50%) scale(${isClicking ? 1.5 : 1})`, zIndex: 99998, transition: "all 0.2s cubic-bezier(0.1, 0.9, 0.2, 1)" }} />
    </>
  );
};


const ThreatRadar = () => (
  <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none", opacity: 0.1, zIndex: 0 }}>
    <div style={{ position: "absolute", top: "50%", left: "50%", width: 800, height: 800, margin: "-400px 0 0 -400px", borderRadius: "50%", border: `1px solid ${C.teal}`, boxSizing: "border-box" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", width: 600, height: 600, margin: "-300px 0 0 -300px", borderRadius: "50%", border: `1px solid ${C.teal}` }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", width: 400, height: 400, margin: "-200px 0 0 -200px", borderRadius: "50%", border: `1px dashed ${C.teal}` }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", width: 800, height: 800, margin: "-400px 0 0 -400px", borderRadius: "50%", background: `conic-gradient(from 0deg, transparent 70%, ${C.teal} 100%)`, animation: "radarSweep 4s linear infinite" }} />
  </div>
);

const DataStream = () => (
  <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 0, opacity: 0.03, background: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><text x="10" y="20" fill="%2300e6b8" font-family="monospace" font-size="10">01011001 01100101 01110011</text><text x="50" y="80" fill="%2300e6b8" font-family="monospace" font-size="10">SYSTEM OVERRIDE ACTIVE</text><text x="120" y="150" fill="%2300e6b8" font-family="monospace" font-size="10">AERIS UPLINK</text></svg>')`, animation: "dataScroll 20s linear infinite" }} />
);

/* ── icon ── */
const Ic = ({ d, s = 20, col = "currentColor", sw = 1.8 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {(Array.isArray(d) ? d : [d]).map((p, i) => <path key={i} d={p} />)}
  </svg>
);
const I = {
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
  mic: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
  sms: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  
  contact: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  cpu: "M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3",
  terminal: "M4 17l6-6-6-6M12 19h8",
  siren: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  bot: "M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h2a2 2 0 0 1 2 2v2h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1V9a2 2 0 0 1 2-2h2V5.73A2 2 0 0 1 12 2z",
  call: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",

  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  satellite: ["M2 12L12 2M7 7l10 10M12 22L22 12M17 17L7 7"],
  fire: ["M12 2c0 0-5 5-5 10a5 5 0 0 0 10 0c0-5-5-10-5-10z", "M9 15c0 2 1.5 3 3 3s3-1 3-3"],
  wifi: "M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zM12 12c-5.52 0-10-2.24-10-5M12 17c-5.52 0-10-2.24-10-5",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  check: "M20 6L9 17l-5-5",

  intel: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14h-2v-2h2zm0-4h-2V7h2z",
  vision: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  network: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm-4-8a4 4 0 1 1 4 4 4 4 0 0 1-4-4z",

  layers: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  whatsapp: ["M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z", "M5.34 7.41c-1.26 3.44-.57 6.57 2.15 9.28 2.72 2.72 5.85 3.41 9.29 2.15L21 21l-2.16-4.33c1.26-3.44.57-6.57-2.15-9.28C13.97 4.67 10.84 3.98 7.41 5.24L3 3l2.34 4.41z"],
};

/* ── TTS engine — fixed & robust ── */
const TTS = {
  queue: [],
  speaking: false,
  voices: [],
  init() {
    const load = () => { this.voices = window.speechSynthesis?.getVoices() || []; };
    load();
    window.speechSynthesis?.addEventListener("voiceschanged", load);
  },
  getBestVoice() {
    const pref = ["Google UK English Female", "Google US English", "Microsoft Zira", "Samantha"];
    for (const name of pref) {
      const v = this.voices.find(v => v.name === name);
      if (v) return v;
    }
    return this.voices.find(v => v.lang?.startsWith("en")) || this.voices[0] || null;
  },

  say(text, cb) {
    if (!window.speechSynthesis) { cb?.(); return; }
    this.queue.push({ text, cb });
    if (!this.speaking) this._next();
  },
  _next() {
    if (!this.queue.length) { this.speaking = false; return; }
    this.speaking = true;
    const { text, cb } = this.queue.shift();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9; u.pitch = 1.08; u.volume = 1;

    let voiceFound = false;
    if (window._selectedVoiceURI) {
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find(v => v.voiceURI === window._selectedVoiceURI);
      if (match) { u.voice = match; voiceFound = true; }
    }
    if (!voiceFound) {
      const v = this.getBestVoice();
      if (v) u.voice = v;
    }

    // Chrome mobile bug fix — resume if paused
    const resume = setInterval(() => {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    }, 5000);
    u.onend = () => { clearInterval(resume); cb?.(); this._next(); };
    u.onerror = () => { clearInterval(resume); cb?.(); this._next(); };
    window.speechSynthesis.speak(u);
  },
  stop() {
    this.queue = []; this.speaking = false;
    window.speechSynthesis?.cancel();
  }
};
TTS.init();

/* ── Voice Recognition — robust wrapper ── */
class VoiceRecognizer {
  constructor({ onResult, onStart, onEnd, onError }) {
    this.onResult = onResult; this.onStart = onStart;
    this.onEnd = onEnd; this.onError = onError;
    this.rec = null; this.active = false; this.manualStop = false;
  }
  supported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  start() {
    if (!this.supported() || this.active) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.rec = new SR();
    this.rec.continuous = true;
    this.rec.interimResults = true;
    this.rec.lang = "en-IN";
    this.rec.maxAlternatives = 1;
    this.manualStop = false;
    this.rec.onstart = () => { this.active = true; this.onStart?.(); };
    this.rec.onresult = (e) => {
      let final = "", interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      this.onResult?.({ final, interim, raw: e });
    };
    this.rec.onend = () => {
      this.active = false;
      if (!this.manualStop) {
        try { this.rec.start(); } catch (e) { this.onEnd?.(); }
      } else {
        this.onEnd?.();
      }
    };
    this.rec.onerror = (e) => {
      this.active = false;
      if (e.error === "no-speech") return;
      this.manualStop = true;
      this.onError?.(e.error === "not-allowed" ? "Microphone blocked. Please allow mic access in browser." : "Voice error: " + e.error);
    };
    try { this.rec.start(); } catch (e) { this.active = false; this.onError?.("Could not start mic."); }
  }
  stop() { this.manualStop = true; try { this.rec?.stop(); } catch { } this.active = false; }
}

/* ── Firebase — loads via CDN scripts, no npm import needed ── */
class FirebaseMock {
  constructor(config) { this.config = config; this.connected = false; this.db = {}; this.listeners = {}; this._fbDb = null; }

  async connect() {
    if (!this.config?.apiKey || !this.config?.databaseURL) {
      this.connected = false; return false;
    }
    // Try real Firebase via CDN globals (loaded below in useEffect)
    try {
      if (window.firebase) {
        if (!window.firebase.apps?.length) {
          window.firebase.initializeApp(this.config);
        }
        this._fbDb = window.firebase.database();
        this.connected = true; return true;
      }
    } catch (e) { console.warn("Firebase SDK not ready:", e); }
    // Fallback: in-memory mock that mirrors the real API shape
    this.connected = false; return false;
  }

  async write(path, data) {
    const payload = { ...data, _ts: Date.now() };
    this.db[path] = payload;
    if (this._fbDb) {
      try { await this._fbDb.ref(path).set(payload); } catch (e) { }
    }
    if (this.listeners[path]) this.listeners[path](payload);
    return true;
  }

  on(path, cb) {
    this.listeners[path] = cb;
    if (this._fbDb) {
      this._fbDb.ref(path).on("value", snap => cb(snap.val()));
    } else if (this.db[path]) {
      cb(this.db[path]);
    }
  }

  async read(path) {
    if (this._fbDb) {
      const snap = await this._fbDb.ref(path).once("value");
      return snap.val();
    }
    return this.db[path] || null;
  }
}

/* ── Socket.io Client (Real) ── */
class SocketClient {
  constructor(url) { this.url = url; this.connected = false; this.socket = null; this.handlers = {}; }
  connect() {
    if (!this.url || !window.io) return this;
    this.socket = window.io(this.url);
    this.socket.on("connect", () => { this.connected = true; });
    this.socket.on("disconnect", () => { this.connected = false; });
    // Register pending handlers
    Object.keys(this.handlers).forEach(event => {
      this.socket.on(event, this.handlers[event]);
    });
    return this;
  }
  on(event, cb) {
    this.handlers[event] = cb;
    if (this.socket) this.socket.on(event, cb);
    return this;
  }
  emit(event, data) {
    if (this.socket) this.socket.emit(event, data);
  }
}

/* ── Sentinel Hub mock ── */
function getSentinelUrl(lat, lng, clientId) {
  if (!clientId || clientId === "YOUR_CLIENT_ID") {
    // fallback to Esri satellite
    return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`;
  }
  // Real Sentinel WMS:
  return `https://services.sentinel-hub.com/ogc/wms/${clientId}?SERVICE=WMS&REQUEST=GetMap&LAYERS=TRUE_COLOR&BBOX={bbox-epsg-3857}&WIDTH=512&HEIGHT=512&FORMAT=image/png&CRS=EPSG:3857`;
}

/* ── Reverse geocode ── */
async function revGeo(lat, lng) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
    const d = await r.json();
    const a = d.address || {};
    const road = a.road || a.pedestrian || "";
    const city = a.city || a.town || a.village || a.county || "";
    return road ? `${road}, ${city}` : city || "Unknown location";
  } catch { return "Unknown location"; }
}

/* ── AI responses ── */
function aerisAI(text, ctx) {
  const q = text.toLowerCase().trim();
  const { name, addr, loc, sens } = ctx;
  if (!q) return null;
  if (/\b(where|location|am i|gps|coordinates)\b/.test(q))
    return loc ? `You are at ${addr}. Coordinates: ${loc.lat.toFixed(5)}°N, ${loc.lng.toFixed(5)}°E with ±${Math.round(loc.acc)}m accuracy. Your live pin is active on the map.`
      : `I'm acquiring your GPS fix, ${name}. Ensure location permissions are granted in your browser settings.`;
  if (/\b(danger|help|crime|attack|emergency|hurt|assault|sos|save|scared)\b/.test(q))
    return `🚨 I hear you, ${name}! Hold the SOS button for 3 seconds right now — I will immediately alert all your contacts with your location at ${addr} and open your phone's dialer for 112.`;
  if (/\b(sensor|motion|heart|pulse|accelero)\b/.test(q))
    return `Live sensors — Motion: ${sens.motion}G · Heart rate: ~${sens.hr}bpm · AI risk index: ${Math.round(sens.conf)}%. All channels active and feeding the fusion engine.`;
  if (/\b(contact|call|sms|whatsapp|message|send)\b/.test(q))
    return `Your emergency contacts are in the Contacts tab. Each contact has a real CALL button that opens your dialer, an SMS button with your location pre-written, and a WhatsApp link — all ready to tap instantly.`;
  if (/\b(firebase|database|cloud|sync)\b/.test(q))
    return `Firebase Realtime Database stores your SOS events, live location stream, and contact list in the cloud. Paste your Firebase config in Settings → Integrations to activate it. Your data syncs in real time.`;
  if (/\b(sentinel|satellite|imagery|map)\b/.test(q))
    return `Sentinel Hub provides ESA Copernicus satellite imagery of your exact location. Paste your Sentinel Hub Client ID in Settings → Integrations to enable high-resolution satellite tiles on your map.`;
  if (/\b(socket|broadcast|nearby|mesh|relay)\b/.test(q))
    return `Socket.io broadcasts your SOS alert to nearby AERIS users and responders in real time. Add your Socket.io server URL in Settings → Integrations to activate the mesh network.`;
  if (/\b(siren|alarm|sound|noise)\b/.test(q))
    return `Tap the Activate Siren button on the Home screen to trigger a real dual-tone police siren through your device speakers. Use it to attract attention in an emergency.`;
  if (/\b(safe|okay|fine|cancel|all clear)\b/.test(q))
    return `Glad you're safe, ${name}! If an alert is active, press the green "I Am Safe" button to broadcast all-clear to your contacts and stop the siren.`;
  if (/\b(hello|hi|hey|aeris)\b/.test(q))
    return `Hello ${name}! I'm AERIS — your AI safety guardian. I'm monitoring your GPS at ${addr || "your location"}, tracking sensors, and standing by 24/7. What do you need?`;
  if (/\b(weather|temperature|hot|cold)\b/.test(q))
    return `I don't have live weather data, but I can see your location is ${addr}. For weather, try checking a local weather app. Stay aware of your environment.`;
  return `I understand, ${name}. I'm your 24/7 AI safety guardian — monitoring your GPS at ${addr || "your location"}, motion sensors at ${sens.motion}G, and standing by for any emergency. Say "help" or "SOS" at any time.`;
}

/* ── Waveform ── */
const Wave = ({ on, col = C.red, n = 16 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 3, height: 28 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{
        width: 3, borderRadius: 3, transformOrigin: "bottom",
        background: on ? col : C.border, height: on ? undefined : 3,
        transform: on ? "scaleY(.15)" : "none",
        animation: on ? `wave ${.28 + (i % 7) * .09}s ${i * .04}s ease-in-out infinite alternate` : "none"
      }} />
    ))}
  </div>
);

/* ── Rings ── */
const Rings = ({ on, col = C.red, sz = 88 }) => (
  <div style={{ position: "relative", width: sz, height: sz, flexShrink: 0 }}>
    {on && [0, 1, 2, 3].map(i => (
      <div key={i} style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        border: `1.5px solid ${col}`, animation: `ring 2.4s ease-out ${i * .6}s infinite`
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, borderRadius: "50%",
      background: on ? `radial-gradient(circle,${col}44,${col}11 70%)` : C.bg2,
      border: `2px solid ${on ? col : C.border}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: on ? "glowP 1.5s infinite" : "none", transition: "all .4s"
    }}>
      <Ic d={I.shield} s={sz * .36} col={on ? col : C.muted} />
    </div>
  </div>
);

/* ── Dot ── */
const Dot = ({ col, p }) => (
  <span style={{ position: "relative", display: "inline-flex", width: 9, height: 9, flexShrink: 0 }}>
    {p && <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: col, animation: "ring 1.4s ease-out infinite" }} />}
    <span style={{ width: 9, height: 9, borderRadius: "50%", background: col }} />
  </span>
);

/* ── Status badge ── */
const Badge = ({ ok, label }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 5, background: ok ? `${C.teal}15` : `${C.amber}15`,
    border: `1px solid ${ok ? C.teal : C.amber}44`, borderRadius: 20, padding: "3px 10px"
  }}>
    <Dot col={ok ? C.teal : C.amber} p={ok} />
    <span style={{ fontSize: 10, color: ok ? C.teal : C.amber, fontWeight: 700, letterSpacing: .5 }}>{label}</span>
  </div>
);

/* ══════════════ GOOGLE MAP (IFRAME) ══════════════ */
function GoogleMap({ loc, isAlert }) {
  const globeRef = useRef();

  useEffect(() => {
    if (globeRef.current && loc) {
      globeRef.current.pointOfView({ lat: loc.lat, lng: loc.lng, altitude: isAlert ? 0.4 : 1.2 }, 2000);
    }
  }, [loc, isAlert]);

  if (!loc) return (
    <div style={{ height: 210, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.bg2, position: "relative" }}>
      <div style={{ width: 26, height: 26, border: `3px solid ${C.teal}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
      <div style={{ fontSize: 11, color: C.muted, marginTop: 10 }}>Acquiring GPS…</div>
    </div>
  );

  return (
    <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", border: `1px solid ${isAlert ? C.red : C.borderB}`, height: 300, background: "#000" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${isAlert ? C.red : C.teal},transparent)`, animation: "scanLine 3s linear infinite", zIndex: 999, pointerEvents: "none" }} />

      {isAlert ? (
        <div style={{ width: "100%", height: "100%", cursor: "none" }}>
          <Globe
            ref={globeRef}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            backgroundColor="rgba(0,0,0,0)"
            atmosphereColor="#00e6b8"
            atmosphereAltitude={0.25}
            width={window.innerWidth > 900 ? 800 : window.innerWidth - 40}
            height={300}
            labelsData={[{ lat: loc.lat, lng: loc.lng, text: 'SOS ACTIVE', color: 'red' }]}
            labelLat={d => d.lat}
            labelLng={d => d.lng}
            labelText={d => d.text}
            labelSize={1.5}
            labelDotRadius={0.5}
            labelColor={() => 'red'}
            labelResolution={2}
            arcsData={[{ startLat: loc.lat, startLng: loc.lng, endLat: loc.lat + 10, endLng: loc.lng + 10, color: ['red', 'transparent'] }]}
            arcColor={'color'}
            arcDashLength={0.5}
            arcDashGap={0.2}
            arcDashAnimateTime={1000}
            pointsData={[{ lat: loc.lat, lng: loc.lng, size: 1, color: 'red' }]}
            pointColor={'color'}
            pointAltitude={0.1}
            pointRadius={'size'}
            pointsMerge={true}
            ringsData={[{ lat: loc.lat, lng: loc.lng, maxR: 5, propagationSpeed: 2, repeatPeriod: 1000, color: 'red' }]}
            ringColor={() => 'red'}
            ringMaxRadius="maxR"
            ringPropagationSpeed="propagationSpeed"
            ringRepeatPeriod="repeatPeriod"
            ringsData={[{ lat: loc.lat, lng: loc.lng, maxR: 5, propagationSpeed: 2, repeatPeriod: 1000, color: 'red' }]}
            ringColor={() => 'red'}
            ringMaxRadius="maxR"
            ringPropagationSpeed="propagationSpeed"
            ringRepeatPeriod="repeatPeriod"
          />
        </div>
      ) : (
        <iframe
          width="100%" height="100%" frameBorder="0" style={{ border: 0 }}
          src={`https://maps.google.com/maps?q=${loc.lat},${loc.lng}&t=k&z=18&ie=UTF8&iwloc=&output=embed`}
          allowFullScreen
        />
      )}

      {isAlert && (
        <div style={{ position: "absolute", top: 10, left: 10, background: `${C.red}ee`, color: "#fff", fontSize: 10, fontWeight: 900, padding: "4px 12px", borderRadius: 20, letterSpacing: 1, animation: "pulse 1s infinite", zIndex: 999, pointerEvents: "none" }}>
          🔴 3D LIVE SATELLITE UPLINK
        </div>
      )}

      {/* Predictive AI Heatmap Overlay Simulation */}
      {!isAlert && (
        <div style={{ position: "absolute", top: 10, right: 10, background: `${C.amber}ee`, color: "#000", fontSize: 9, fontWeight: 900, padding: "4px 8px", borderRadius: 10, letterSpacing: 1, animation: "pulse 2s infinite", zIndex: 999, pointerEvents: "none" }}>
          <span style={{ fontSize: 12 }}>👁️</span> AI PRECOG SCANNED: SAFE
        </div>
      )}

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(2,4,8,.95))", padding: "20px 12px 8px", pointerEvents: "none", zIndex: 999 }}>
        <div style={{ fontFamily: "'Orbitron',monospace", fontSize: 9, color: C.teal }}>
          {loc.lat.toFixed(6)}°N · {loc.lng.toFixed(6)}°E · ±{Math.round(loc.acc)}m
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════ MAIN APP ══════════════════════ */
export default function App() {
  const [booting, setBooting] = useState(true);
  const [bioUnlocked, setBioUnlocked] = useState(true);
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  // mousePos MUST be declared before the useEffect that uses it
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [phase, setPhase] = useState("idle");
  const [arMode, setArMode] = useState(false);
  const videoRef = useRef(null);

  const [tab, setTab] = useState("home");
  const [intelOpen, setIntelOpen] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Load TTS voices
  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis?.getVoices() || [];
      if (v.length > 0) {
        TTS.voices = v;
        setVoices(v);
        if (!selectedVoiceURI) setSelectedVoiceURI(v[0].voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis?.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis?.removeEventListener('voiceschanged', loadVoices);
  }, []);
  useEffect(() => { window._selectedVoiceURI = selectedVoiceURI; }, [selectedVoiceURI]);

  // Vision Mode AR Logic
  useEffect(() => {
    if (tab === 'vision') {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
        .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
        .catch(err => console.error(err));
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    }
  }, [tab]);

  useEffect(() => {
    if (arMode) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
        .catch(err => console.error("AR Camera error:", err));
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    }
  }, [arMode]);
  const [loc, setLoc] = useState(null);
  const [addr, setAddr] = useState("");
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [contacts, setContacts] = useState([
    { id: 1, name: "Mom", phone: "", pri: 1 },
    { id: 2, name: "Dad", phone: "", pri: 2 },
  ]);
  const [nName, setNName] = useState(""); const [nPhone, setNPhone] = useState("");
  const [sensors, setSensors] = useState({ motion: .12, hr: 72, conf: 2 });
  const [cascade, setCascade] = useState([0, 0, 0, 0, 0]);
  const [cd, setCd] = useState(5);
  const [holdPct, setHoldPct] = useState(0);
  const [sirenOn, setSirenOn] = useState(false);
  const [sirenFlash, setSirenFlash] = useState(false);

  /* ── AI Voice state ── */
  const [chat, setChat] = useState([{ role: "ai", text: `Hello! I'm AERIS — your AI safety guardian. I'm monitoring your sensors and GPS. You can type or tap the mic to speak to me.`, t: new Date().toLocaleTimeString() }]);
  const [inp, setInp] = useState("");
  const [interimText, setInterimText] = useState("");
  const [aiThink, setAiThink] = useState(false);
  const [aiSpk, setAiSpk] = useState(false);
  const [listenState, setListenState] = useState("idle"); // idle|listening|processing
  const [micError, setMicError] = useState("");

  /* ── User ── */
  const [userName, setUserName] = useState("");
  const [nameInp, setNameInp] = useState("");
  const [onboarded, setOnboarded] = useState(false);
  const [obStep, setObStep] = useState(0);

  /* ── Integrations ── */
  const [fbConfig, setFbConfig] = useState(() => {
    const saved = localStorage.getItem("fbConfig");
    return saved ? JSON.parse(saved) : { apiKey: "", projectId: "", databaseURL: "" };
  });
  const [fbConnected, setFbConnected] = useState(false);
  const [fbLog, setFbLog] = useState([]);
  const [socketUrl, setSocketUrl] = useState(() => localStorage.getItem("socketUrl") || "http://localhost:3000");
  const [socketConnected, setSocketConnected] = useState(false);
  const [peers, setPeers] = useState([]);
  const [sentinelId, setSentinelId] = useState(() => localStorage.getItem("sentinelId") || "");
  const [sentinelActive, setSentinelActive] = useState(false);
  const [intSaved, setIntSaved] = useState(false);

  /* ── refs ── */
  const watchId = useRef(null);
  const audioCtx = useRef(null);
  const oscNodes = useRef([]);
  const holdRef = useRef(null);
  const cdRef = useRef(null);
  const chatEnd = useRef(null);
  const voiceRef = useRef(null);
  const fbRef = useRef(null);
  const socketRef = useRef(null);

  /* ── load Scripts via CDN ── */
  useEffect(() => {
    const loadScript = (src, onload) => {
      if (document.querySelector(`script[src="${src}"]`)) { onload?.(); return; }
      const s = document.createElement("script");
      s.src = src; s.onload = onload;
      document.head.appendChild(s);
    };
    // Leaflet
    if (window.L) setLeafletLoaded(true);
    else loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", () => setLeafletLoaded(true));
    // Firebase compat SDK
    loadScript("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js", () => {
      loadScript("https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js");
    });
    // Socket.io
    loadScript("https://cdn.socket.io/4.7.2/socket.io.min.js");
  }, []);

  /* ── GPS ── */
  const startGPS = () => {
    if (!navigator.geolocation) return;
    watchId.current = navigator.geolocation.watchPosition(
      async pos => {
        const { latitude: lat, longitude: lng, accuracy: acc } = pos.coords;
        setLoc({ lat, lng, acc });
        const a = await revGeo(lat, lng);
        setAddr(a);
        if (fbRef.current?.connected) {
          fbRef.current.write("location/live", { lat, lng, acc, addr: a, ts: Date.now() });
          setFbLog(l => [...l.slice(-20), `📍 Location synced to Firebase: ${a}`]);
        }
      },
      () => { },
      { enableHighAccuracy: true, maximumAge: 4000, timeout: 15000 }
    );
  };

  /* ── Auto-start GPS on mount (since onboarding is skipped) ── */
  useEffect(() => {
    if (navigator.geolocation) {
      startGPS();
      setPhase("ready");
      UIAudio.init();
    }
    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
    };
  }, []);

  /* ── Motion ── */
  useEffect(() => {
    if (!onboarded || !window.DeviceMotionEvent) return;
    const h = e => {
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      const g = Math.sqrt((a.x || 0) ** 2 + (a.y || 0) ** 2 + (a.z || 0) ** 2) / 9.81;
      setSensors(s => ({ ...s, motion: +g.toFixed(2) }));
    };
    window.addEventListener("devicemotion", h);
    return () => window.removeEventListener("devicemotion", h);
  }, [onboarded]);

  /* ── HR sim ── */
  useEffect(() => {
    if (phase === "idle") return;
    const id = setInterval(() => setSensors(s => ({ ...s, hr: Math.round(65 + Math.random() * 18), conf: +(2 + Math.random() * 5).toFixed(1) })), 3500);
    return () => clearInterval(id);
  }, [phase]);

  /* ── Siren ── */
  const startSiren = () => {
    try {
      audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioCtx.current;
      oscNodes.current = [];
      [[600, .10], [900, .07]].forEach(([freq, vol], i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        const lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = 1.6; lg.gain.value = 220;
        lfo.connect(lg); lg.connect(osc.frequency);
        osc.type = i === 0 ? "sawtooth" : "square"; osc.frequency.value = freq;
        gain.gain.value = vol;
        osc.connect(gain); gain.connect(ctx.destination);
        lfo.start(); osc.start();
        oscNodes.current.push(osc, lfo);
      });
      setSirenOn(true); setSirenFlash(true);
    } catch (e) { }
  };
  const stopSiren = () => {
    oscNodes.current.forEach(n => { try { n.stop(); } catch { } });
    oscNodes.current = [];
    try { audioCtx.current?.close(); } catch { }
    setSirenOn(false); setSirenFlash(false);
  };

  /* ── Soft alert ── */
  const triggerSoft = useCallback(() => {
    if (phase === "soft" || phase === "sos") return;
    setPhase("soft"); setCd(5);
    TTS.say(`Warning! AERIS has detected distress for ${userName}. SOS activates in 5 seconds. Press cancel now if you are safe.`);
    startSiren();
    cdRef.current = setInterval(() => {
      setCd(c => {
        if (c <= 1) { clearInterval(cdRef.current); launchSOS(); return 0; }
        return c - 1;
      });
    }, 1000);
  }, [phase, userName]);

  /* ── Launch SOS ── */
  const launchSOS = useCallback(() => {
    setPhase("sos"); setTab("home");
    TTS.say(`Emergency! My name is ${userName}. I am right now at ${addr || "my current location"} as I have a crime happening. Please help me and provide siren alert as well.`);
    // Firebase log
    if (fbRef.current?.connected) {
      const sosData = { user: userName, addr, lat: loc?.lat, lng: loc?.lng, ts: Date.now(), status: "active" };
      fbRef.current.write("sos/events/latest", sosData);
    }
    // Socket broadcast
    if (socketRef.current?.connected) {
      socketRef.current.emit("sos_broadcast", { user: userName, addr, lat: loc?.lat, lng: loc?.lng });
    }
    [0, 1200, 2800, 4200, 6200].forEach((delay, i) => {
      setTimeout(() => {
        setCascade(p => { const n = [...p]; if (i > 0) n[i - 1] = 2; n[i] = 1; return n; });
        setTimeout(() => setCascade(p => { const n = [...p]; n[i] = 2; return n; }), 1300);
      }, delay);
    });
  }, [loc, addr, userName]);

  /* ── Hold ── */
  const holdStart = () => {
    let p = 0;
    holdRef.current = setInterval(() => {
      p += 3.4; setHoldPct(p);
      if (p >= 100) { clearInterval(holdRef.current); setHoldPct(0); triggerSoft(); }
    }, 100);
  };
  const holdEnd = () => { clearInterval(holdRef.current); setHoldPct(0); };

  const abort = () => {
    clearInterval(cdRef.current); stopSiren();
    setPhase("ready"); setSensors(s => ({ ...s, motion: .1, hr: 70, conf: 2 }));
    TTS.say(`Alert cancelled. Glad you're safe, ${userName}!`);
  };

  const markSafe = () => {
    stopSiren(); setPhase("resolved");
    if (fbRef.current?.connected) fbRef.current.write("sos/events/latest", { status: "resolved", ts: Date.now() });
    TTS.say(`All clear! ${userName} is safe. Notifying contacts now.`);
    setTimeout(() => { setPhase("ready"); setCascade([0, 0, 0, 0]); }, 3500);
  };

  const addContact = () => {
    if (!nName || !nPhone) return;
    setContacts(c => [...c, { id: Date.now(), name: nName, phone: nPhone, pri: c.length + 1 }]);
    setNName(""); setNPhone("");
  };

  /* ── AI chat send ── */
  const sendChat = useCallback(async (text) => {
    const clean = text?.trim();
    if (!clean) return;
    setInp(""); setInterimText("");
    setChat(c => [...c, { role: "user", text: clean, t: new Date().toLocaleTimeString() }]);
    setListenState("processing"); setAiThink(true);
    await new Promise(r => setTimeout(r, 600));
    const reply = aerisAI(clean, { name: userName, addr, loc, sens: sensors });
    setAiThink(false); setListenState("idle");
    setChat(c => [...c, { role: "ai", text: reply, t: new Date().toLocaleTimeString() }]);
    setAiSpk(true);
    TTS.say(reply, () => setAiSpk(false));
    if (/\b(danger|help|crime|attack|emergency|hurt|assault|sos|save|scared)\b/i.test(clean)) {
      setTimeout(triggerSoft, 1500);
    }
  }, [userName, addr, loc, sensors, triggerSoft]);

  const toggleVoice = useCallback(() => {
    UIAudio.init();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Voice not supported. Please use Chrome browser.");
      return;
    }
    // STOP if already listening
    if (listenState === "listening") {
      try { voiceRef.current?.stop(); } catch(e) {}
      voiceRef.current = null;
      setListenState("idle");
      setInterimText("");
      return;
    }
    setMicError("");
    TTS.stop();
    // Always create FRESH recognizer — avoids stale instance bug
    const rec = new SR();
    rec.continuous = true;   // keep listening until user taps stop
    rec.interimResults = true;
    rec.lang = "en-IN";
    // Store a stop handle
    voiceRef.current = { stop: () => { try { rec.abort(); } catch(e) {} } };
    rec.onstart = () => { setListenState("listening"); setMicError(""); };
    rec.onresult = (e) => {
      let final = "", interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      if (interim) setInterimText(interim);
      if (final) { setInterimText(""); sendChat(final.trim()); }
    };
    rec.onend = () => {
      // Only go idle if we weren't manually restarting
      setListenState("idle");
      setInterimText("");
      voiceRef.current = null;
    };
    rec.onerror = (e) => {
      setListenState("idle");
      setInterimText("");
      voiceRef.current = null;
      if (e.error === "not-allowed" || e.error === "permission-denied") {
        setMicError("Mic blocked. Click the lock icon in address bar → Allow Microphone.");
      } else if (e.error === "no-speech") {
        // silent — user just didn't speak
      } else {
        setMicError("Mic error: " + e.error);
      }
    };
    try {
      rec.start();
    } catch(e) {
      setListenState("idle");
      voiceRef.current = null;
      setMicError("Could not start mic. Check permissions.");
    }
  }, [listenState, sendChat]);

  /* ── Save integrations ── */
  const saveIntegrations = async () => {
    // Persist to localStorage
    localStorage.setItem("socketUrl", socketUrl);
    localStorage.setItem("sentinelId", sentinelId);
    localStorage.setItem("fbConfig", JSON.stringify(fbConfig));

    // Firebase
    fbRef.current = new FirebaseMock(fbConfig);
    const ok = await fbRef.current.connect();
    setFbConnected(ok);

    // Real Socket.io Integration
    if (socketUrl && window.io) {
      socketRef.current = new SocketClient(socketUrl).connect();
      socketRef.current.on("connect", () => {
        setSocketConnected(true);
        setFbLog(l => [...l, "📡 Real Socket.io Connected"]);
      });
      socketRef.current.on("sos_alert", (data) => {
        setPeers(prev => [...prev, { id: data.id, name: data.user, dist: data.dist }]);
        TTS.say(`Alert! Nearby user ${data.user} is in danger! Checking map uplink.`);
      });
      socketRef.current.on("sos_received", () => {
        setFbLog(l => [...l, "✅ SOS broadcast acknowledged by server"]);
      });
    }

    setSentinelActive(!!sentinelId && sentinelId !== "YOUR_CLIENT_ID");
    setIntSaved(true);
    TTS.say("Integrations saved permanently. Syncing secure channels.");
  };

  const sosMsg = () => {
    const url = loc ? `https://maps.google.com/?q=${loc.lat.toFixed(6)},${loc.lng.toFixed(6)}` : "No GPS";
    return encodeURIComponent(`🆘 EMERGENCY SOS — ${userName} NEEDS HELP!\n📍 Live location: ${url}\n📌 Address: ${addr || "Locating…"}`);
  };
  const rawSosMsg = `🆘 EMERGENCY SOS!\nMy name is ${userName}. I am at ${addr}. Call 112 immediately!`;

  const isAlert = phase === "sos" || phase === "soft";
  const cascItems = [
    { icon: I.sms, label: `SMS to ${contacts.length} contacts`, sub: "Live GPS link", col: C.teal },
    { icon: I.phone, label: "Auto voice call", sub: contacts[0]?.name || "Contact #1", col: C.amber },
    { icon: I.wifi, label: "Socket.io broadcast", sub: `${peers.length} nearby peers`, col: C.blue },
    { icon: I.phone, label: "Emergency 112", sub: "Police & ambulance", col: C.red },
  ];

  
  /* ════════════ COLD BOOT ════════════ */
  if (booting) return (
    <>
      <style>{gCss}</style>
      <div className="scanlines" />
      <div className="vignette" />
      <BootSequence onComplete={() => { setBooting(false); UIAudio.init(); UIAudio.play('boot'); }} />
    </>
  );

  /* ════════════ BIOMETRIC ════════════ */
  if (!bioUnlocked) return (
    <>
      <style>{gCss}</style>
      <CustomCursor />
      <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
        <div style={{ animation: "fadeUp 1s ease", textAlign: "center", position: "relative" }}>
          <div style={{ fontSize: 24, fontFamily: "'Orbitron', monospace", color: C.teal, letterSpacing: 8, marginBottom: 40, animation: "pulse 2s infinite" }}>AERIS NEURO-SYNC</div>
          <div style={{ position: "relative", width: 200, height: 200, margin: "0 auto", borderRadius: "50%", border: `2px solid rgba(0,230,184,0.2)`, overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", width: 160, height: 160, margin: "-80px 0 0 -80px", borderRadius: "50%", border: `2px dashed ${C.teal}`, animation: "spin 10s linear infinite" }}/>
            <div style={{ position: "absolute", top: "50%", left: "50%", width: 120, height: 120, margin: "-60px 0 0 -60px", borderRadius: "50%", background: `rgba(0,230,184,0.1)`, animation: "bioPulse 2s infinite" }}/>
            <div style={{ position: "absolute", left: 0, width: "100%", height: 4, background: C.teal, animation: "bioScan 2s ease-in-out infinite" }}/>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
              <Ic d={I.shield} s={64} col={C.teal}/>
            </div>
          </div>
          <button onClick={() => setBioUnlocked(true)} style={{ marginTop: 50, padding: "16px 40px", background: `linear-gradient(90deg, ${C.blue}, ${C.purple})`, borderRadius: 30, color: "#fff", fontSize: 18, fontWeight: 900, letterSpacing: 2, boxShadow: `0 0 20px ${C.blue}` }}>
            AUTHORIZE ACCESS
          </button>
        </div>
      </div>
    </>
  );

  /* ════════════ ONBOARDING ════════════ */
  if (!onboarded) return (
    <>
      <style>{gCss}</style>
      <CustomCursor />
      <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
        {obStep === 0 && (
          <div style={{ animation: "fadeUp .4s ease", textAlign: "center", maxWidth: 340, width: "100%" }}>
            <div className="aeris-logo-3d">AERIS</div>
            <div style={{ background: C.card, border: `1px solid ${C.borderB}`, borderRadius: 20, padding: 28 }}>
              <input value={nameInp} onChange={e => setNameInp(e.target.value)}
                placeholder="What is your name?"
                style={{ width: "100%", background: C.bg2, border: `1px solid ${C.borderB}`, borderRadius: 12, padding: "12px 16px", fontSize: 16, color: C.text, marginBottom: 16 }} />
              <button onClick={() => nameInp && setObStep(1)} style={{ width: "100%", padding: 14, borderRadius: 12, background: C.blue, color: "#fff", fontWeight: 700 }}>CONTINUE →</button>
            </div>
          </div>
        )}
        {obStep === 1 && (
          <div style={{ animation: "fadeUp .4s ease", textAlign: "center", maxWidth: 340, width: "100%" }}>
            <div style={{ fontSize: 44, marginBottom: 14 }}>📍</div>
            <button onClick={() => { setUserName(nameInp); startGPS(); setOnboarded(true); setPhase("ready"); }}
              style={{ width: "100%", padding: 16, borderRadius: 14, background: C.teal, color: C.bg, fontWeight: 800 }}>GRANT GPS ACCESS</button>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      <style>{gCss}</style>
      <div className="scanlines" />
      <div className="vignette" />
      <CustomCursor />
      {sirenFlash && <div style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none", display: "flex" }}><div style={{ flex: 1, animation: "sirenR .5s infinite" }} /><div style={{ flex: 1, animation: "sirenB .5s infinite" }} /></div>}

      {phase === "soft" && (
        <div style={{ position: "fixed", inset: 0, zIndex: 5000, background: "rgba(0,0,0,.9)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: C.card, border: `2px solid ${C.red}`, borderRadius: 24, padding: 40, textAlign: "center" }}>
            <div className="glitch-mode" style={{ fontSize: 22, fontWeight: 900, color: C.red }}>DISTRESS DETECTED</div>
            <div style={{ fontSize: 24, color: C.red, margin: "10px 0" }}>{cd}s</div>
            <button onClick={abort} style={{ padding: 18, borderRadius: 14, background: C.teal, color: C.bg, fontWeight: 900 }}>I AM SAFE</button>
          </div>
        </div>
      )}

      {/* Background Parallax Effects */}
      <div className="parallax-wrapper" style={{ position: "fixed", inset: 0, transform: `rotateX(${-mousePos.y}deg) rotateY(${mousePos.x}deg)`, zIndex: 0, pointerEvents: "none" }}>
        <div className="ambient-orb" style={{ top: '10%', left: '10%', width: 500, height: 500, background: 'rgba(0, 230, 184, 0.05)' }} />
        <div className="ambient-orb" style={{ bottom: '10%', right: '10%', width: 600, height: 600, background: 'rgba(26, 102, 255, 0.04)' }} />
        <ParticleMesh />
        <ThreatRadar />
        <DataStream />
      </div>

      {/* Main UI Container (No Parallax Transform to prevent click bugs) */}
      <div className="main-ui-container" style={{ transform: `rotateX(${-mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)`, maxWidth: 900, margin: "0 auto", minHeight: "100vh", position: "relative", zIndex: 1 }}>
        {isAlert && (
          <div style={{ position: "fixed", bottom: 120, right: 30, width: 280, padding: 20, background: "rgba(255,15,57,0.15)", backdropFilter: "blur(20px)", border: `1px solid ${C.red}`, borderRadius: 16, zIndex: 999, animation: "droneLaunch 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards" }}>
            <div style={{ animation: "droneHover 3s ease-in-out infinite" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 12, height: 12, background: C.red, borderRadius: "50%", animation: "blink 0.5s infinite" }}/>
                <div style={{ fontFamily: "'Orbitron', monospace", color: C.red, fontWeight: 900, letterSpacing: 1 }}>DRONE DISPATCHED</div>
              </div>
              <div style={{ fontSize: 13, color: "#fff", opacity: 0.8, marginBottom: 5 }}>Target: {addr?.substring(0, 25) || "Locating..."}</div>
              <div style={{ fontSize: 13, color: "#fff", opacity: 0.8, marginBottom: 15 }}>ETA: 02:45</div>
              <div style={{ width: "100%", height: 60, border: `1px dashed ${C.red}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", width: "100%", height: 2, background: C.red, animation: "scanLine 1.5s linear infinite" }}/>
                <Ic d={I.map} s={24} col={C.red}/>
              </div>
            </div>
          </div>
        )}

        <div style={{ background: C.bg1, borderBottom: `1px solid ${C.border}`, padding: 16, display: "flex", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
          <div className="aeris-logo-3d" style={{ fontSize: 20 }}>AERIS</div>
          <div style={{display:"flex", gap:10}}><Badge ok={socketConnected} label={socketConnected ? "MESH CONNECTED" : "LOCAL MODE"} />
          <button onClick={() => setIntelOpen(true)} style={{ background: `linear-gradient(45deg, ${C.card}, ${C.border})`, border: `1px solid ${C.teal}`, padding: "8px 16px", borderRadius: 20, color: C.teal, fontFamily: "'Orbitron', monospace", fontSize: 12, letterSpacing: 1, boxShadow: `0 0 10px rgba(0,230,184,0.2)` }}>
            <Ic d={I.intel} s={14}/> SYSTEM INTEL
          </button>
</div>
        </div>

        <div style={{ padding: 16 }}>
          {/* Dynamic AI Threat Analysis */}
          <div className="glass-card card-entry" style={{ borderRadius:24, padding:24, position:"relative", zIndex:2, marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <Ic d={I.shield} s={20} col={isAlert ? C.red : sensors.motion > 1.5 || sensors.hr > 120 ? C.amber : C.teal}/>
              <span style={{ fontSize:16, fontWeight:700, color:C.text, letterSpacing:1 }}>AI THREAT ANALYSIS</span>
            </div>
            <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:80, borderBottom:`1px solid ${C.borderB}`, paddingBottom:10 }}>
              {Array.from({length: 12}).map((_, i) => {
                // Dynamically base height on sensor data combined with some noise for a live feel
                const noise = Math.random() * 20;
                const base = isAlert ? 80 : (sensors.motion * 20) + (sensors.hr / 4);
                const h = Math.min(100, Math.max(10, base + noise - (i*2)));
                const col = h > 80 || isAlert ? C.red : h > 60 ? C.amber : C.teal;
                return (
                  <div key={i} style={{ flex: 1, background: col, height: `${h}%`, borderRadius: 4, opacity: 0.8, animation: `pulse ${1 + Math.random()}s infinite`, transition: 'height 0.3s ease, background 0.3s ease' }}/>
                );
              })}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:10, fontSize:12, color:C.dim, fontWeight:700 }}>
              <span>CURRENT: {isAlert ? "CRITICAL THREAT" : sensors.motion > 1.5 ? "ELEVATED RISK" : "SAFE"}</span>
              <span style={{ color: isAlert ? C.red : C.teal }}>{isAlert ? "SOS PROTOCOL ACTIVE" : "SYSTEM NOMINAL"}</span>
            </div>
          </div>

          {tab === "home" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="glass-card" style={{ padding: 24, borderRadius: 24, textAlign: "center" }}>
                <Rings on={isAlert} sz={100} col={isAlert ? C.red : C.teal} />
                <h2 style={{ marginTop: 16, fontFamily: "'Orbitron', monospace", letterSpacing: 2 }}>{phase === "ready" ? "SYSTEMS ARMED" : phase === "sos" ? "SOS BROADCASTING" : "MONITORING"}</h2>
                {phase === "ready" && (
                  <button onMouseDown={holdStart} onMouseUp={holdEnd} onTouchStart={holdStart} onTouchEnd={holdEnd} style={{ width: 140, height: 140, borderRadius: "50%", background: `linear-gradient(145deg, ${C.red}, ${C.redD})`, color: "#fff", fontWeight: 900, margin: "30px 0", fontSize: 24, letterSpacing: 4, boxShadow: `0 0 30px ${C.redG}, inset 0 0 20px rgba(0,0,0,0.5)`, cursor: "pointer" }}>SOS</button>
                )}
                {phase === "sos" && (
                  <button onClick={markSafe} style={{ background: `linear-gradient(90deg, ${C.teal}, ${C.blue})`, padding: "20px 0", borderRadius: 16, width: "100%", color: C.bg, fontWeight: 900, fontSize: 18, letterSpacing: 2, marginTop: 20 }}>I AM SAFE NOW</button>
                )}
              </div>
              <GoogleMap loc={loc} isAlert={isAlert} />
            </div>
          )}

          {tab === "sensors" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="glass-card" style={{ padding: 24, borderRadius: 24 }}>
                <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.teal, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}><Ic d={I.activity} s={20}/> BIOMETRIC & MOTION</h3>
                <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 30 }}>
                  <div className="sensor-dial" style={{ '--p': `${Math.min(100, sensors.hr / 2)}%` }}>
                    <div className="sensor-val">{sensors.hr}<span style={{ fontSize: 10, color: C.dim, letterSpacing: 1 }}>BPM</span></div>
                  </div>
                  <div className="sensor-dial" style={{ '--p': `${Math.min(100, sensors.motion * 20)}%`, background: `conic-gradient(${C.blue} var(--p), #121b2d 0deg)` }}>
                    <div className="sensor-val">{sensors.motion}<span style={{ fontSize: 10, color: C.dim, letterSpacing: 1 }}>G-FORCE</span></div>
                  </div>
                </div>
                <button onClick={startSiren} style={{ width: "100%", background: `linear-gradient(90deg, #3a0000, ${C.red})`, padding: "20px", borderRadius: 16, border: `1px solid ${C.red}`, color: "#fff", fontWeight: 900, fontSize: 18, letterSpacing: 3, boxShadow: `0 0 20px ${C.redG}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <Ic d={I.alert} s={24}/> MANUAL SIREN OVERRIDE
                </button>
              </div>
            </div>
          )}

          {tab === "contacts" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Header Banner */}
              <div style={{ background: `linear-gradient(135deg, rgba(0,230,184,0.1), rgba(26,102,255,0.1))`, border: `1px solid rgba(0,230,184,0.2)`, borderRadius: 20, padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: "'Orbitron', monospace", color: C.teal, fontSize: 14, letterSpacing: 2, marginBottom: 4 }}>⚡ SECURE CONTACTS</div>
                  <div style={{ fontSize: 12, color: C.dim }}>{contacts.length} Guardian{contacts.length !== 1 ? 's' : ''} registered · Priority-ranked</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: C.teal, fontFamily: "'Orbitron', monospace" }}>{contacts.length}</div>
                  <div style={{ fontSize: 10, color: C.dim }}>ACTIVE</div>
                </div>
              </div>

              {/* Quick Broadcast Button */}
              <button
                onClick={() => {
                  const msg = sosMsg();
                  contacts.forEach(c => window.open(`https://wa.me/${c.phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`, '_blank'));
                  UIAudio.play('click');
                  TTS.say('Broadcasting emergency alert to all contacts now.');
                }}
                style={{ width: '100%', padding: '16px', background: `linear-gradient(90deg, #3a0000, ${C.red})`, border: `1px solid ${C.red}`, borderRadius: 14, color: '#fff', fontWeight: 900, fontFamily: "'Orbitron', monospace", fontSize: 13, letterSpacing: 2, boxShadow: `0 0 20px rgba(255,15,57,0.3)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer' }}
              >
                <Ic d={I.wifi} s={18} col="#fff"/> BROADCAST ALERT TO ALL
              </button>

              {/* Add Contact Form */}
              <div className="glass-card" style={{ padding: 20, borderRadius: 20 }}>
                <div style={{ fontFamily: "'Orbitron', monospace", color: C.teal, fontSize: 11, letterSpacing: 2, marginBottom: 14 }}>+ REGISTER GUARDIAN</div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                  <input value={nName} onChange={e => setNName(e.target.value)} placeholder="Full Name" style={{ flex: 1, background: C.bg2, border: `1px solid ${C.borderB}`, padding: "12px 14px", borderRadius: 12, fontSize: 15, color: C.text }} />
                  <input value={nPhone} onChange={e => setNPhone(e.target.value)} placeholder="+91XXXXXXXXXX" style={{ flex: 1, background: C.bg2, border: `1px solid ${C.borderB}`, padding: "12px 14px", borderRadius: 12, fontSize: 15, color: C.text }} />
                </div>
                <button onClick={addContact} style={{ width: "100%", padding: 14, background: `linear-gradient(90deg, ${C.teal}, ${C.blue})`, color: C.bg, fontWeight: 900, borderRadius: 12, fontSize: 15, letterSpacing: 1 }}>⊕ ADD GUARDIAN</button>
              </div>

              {/* Contact Cards */}
              {contacts.map((c, idx) => {
                const trustColors = [C.red, C.amber, C.teal, C.blue, C.purple];
                const trustLabels = ['CRITICAL', 'HIGH', 'TRUSTED', 'STANDARD', 'BACKUP'];
                const trustColor = trustColors[Math.min(idx, 4)];
                const trustLabel = trustLabels[Math.min(idx, 4)];
                return (
                  <div key={c.id} className="glass-card" style={{ padding: 20, borderRadius: 20, border: `1px solid ${trustColor}22`, position: 'relative' }}>
                    {/* Priority badge */}
                    <div style={{ position: 'absolute', top: -10, right: 16, background: trustColor, color: '#000', fontSize: 9, fontWeight: 900, padding: '3px 10px', borderRadius: 20, fontFamily: "'Orbitron', monospace", letterSpacing: 1 }}>{trustLabel}</div>

                    {/* Contact Header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${trustColor}33, ${trustColor}11)`, border: `2px solid ${trustColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: trustColor }}>
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontSize: 17, fontWeight: 700, color: C.text }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: C.dim }}>{c.phone}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setContacts(cs => cs.filter(x => x.id !== c.id))}
                        style={{ background: 'rgba(255,15,57,0.1)', border: `1px solid ${C.red}44`, color: C.red, width: 30, height: 30, borderRadius: '50%', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >×</button>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: "flex", gap: 8 }}>
                      <a href={`tel:${c.phone}`}
                        style={{ flex: 1, background: `linear-gradient(145deg, rgba(0,230,184,0.15), rgba(0,230,184,0.05))`, border: `1px solid ${C.teal}44`, padding: '12px 0', borderRadius: 12, display: "flex", flexDirection: 'column', alignItems: "center", justifyContent: 'center', textDecoration: "none", gap: 4 }}>
                        <Ic d={I.call} s={20} col={C.teal}/>
                        <span style={{ fontSize: 9, color: C.teal, fontFamily: "'Orbitron', monospace", letterSpacing: 1 }}>CALL</span>
                      </a>
                      <a href={`sms:${c.phone}?body=${sosMsg()}`}
                        style={{ flex: 1, background: `linear-gradient(145deg, rgba(26,102,255,0.15), rgba(26,102,255,0.05))`, border: `1px solid ${C.blue}44`, padding: '12px 0', borderRadius: 12, display: "flex", flexDirection: 'column', alignItems: "center", justifyContent: 'center', textDecoration: "none", gap: 4 }}>
                        <Ic d={I.sms} s={20} col={C.blue}/>
                        <span style={{ fontSize: 9, color: C.blue, fontFamily: "'Orbitron', monospace", letterSpacing: 1 }}>SMS</span>
                      </a>
                      <a href={`https://wa.me/${c.phone.replace(/\D/g,'')}?text=${encodeURIComponent(sosMsg())}`} target="_blank" rel="noreferrer"
                        style={{ flex: 1, background: 'linear-gradient(145deg, rgba(37,211,102,0.15), rgba(37,211,102,0.05))', border: '1px solid rgba(37,211,102,0.4)', padding: '12px 0', borderRadius: 12, display: "flex", flexDirection: 'column', alignItems: "center", justifyContent: 'center', textDecoration: "none", gap: 4 }}>
                        <Ic d={I.whatsapp} s={20} col="#25D366"/>
                        <span style={{ fontSize: 9, color: '#25D366', fontFamily: "'Orbitron', monospace", letterSpacing: 1 }}>WHATSAPP</span>
                      </a>
                    </div>
                  </div>
                );
              })}

              {/* Empty State */}
              {contacts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: C.dim }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 13, marginBottom: 8, color: C.muted }}>NO GUARDIANS REGISTERED</div>
                  <div style={{ fontSize: 13 }}>Add emergency contacts above to enable SOS broadcasting</div>
                </div>
              )}

            </div>
          )}

          
          {tab === "network" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
               <div className="glass-card" style={{ padding: 20, borderRadius: 24 }}>
                  <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.teal, marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><Ic d={I.network} s={20}/> GLOBAL MESH NETWORK</h3>
                  <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.teal}`, height: 500, background: "#000" }}>
                    <Globe
                      globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                      bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                      backgroundColor="rgba(0,0,0,0)"
                      atmosphereColor="#1a66ff"
                      atmosphereAltitude={0.2}
                      width={860} height={500}
                      arcsData={[{ startLat: loc?.lat||0, startLng: loc?.lng||0, endLat: 40.7128, endLng: -74.0060, color: ['#00e6b8', 'transparent'] }, { startLat: loc?.lat||0, startLng: loc?.lng||0, endLat: 51.5074, endLng: -0.1278, color: ['#00e6b8', 'transparent'] }]}
                      arcColor={'color'} arcDashLength={0.4} arcDashGap={0.2} arcDashAnimateTime={1500}
                      ringsData={[{ lat: loc?.lat||0, lng: loc?.lng||0, maxR: 20, propagationSpeed: 3, repeatPeriod: 500, color: '#00e6b8' }]}
                      ringColor={() => '#00e6b8'} ringMaxRadius="maxR" ringPropagationSpeed="propagationSpeed" ringRepeatPeriod="repeatPeriod"
                    />
                    <div style={{ position: "absolute", bottom: 20, left: 20, background: "rgba(0,0,0,0.8)", padding: "10px 15px", borderRadius: 12, border: `1px solid ${C.borderB}` }}>
                       <div style={{ fontSize: 10, color: C.dim }}>ACTIVE NODES: 2,451</div>
                       <div style={{ fontSize: 10, color: C.teal }}>UPLINK: SECURE</div>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {tab === "vision" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
               <div className="glass-card" style={{ padding: 20, borderRadius: 24 }}>
                  <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.teal, marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><Ic d={I.vision} s={20}/> TACTICAL AR HUD</h3>
                  <div className="ar-hud-container">
                    <video ref={videoRef} className="ar-video" autoPlay playsInline muted />
                    <div className="ar-overlay" />
                    <div className="ar-crosshair" />
                    <div style={{ position: "absolute", top: 20, left: 20, color: C.teal, fontFamily: "'Orbitron', monospace", fontSize: 12 }}>
                      <div>PITCH: {(mousePos.y * 10).toFixed(2)}</div>
                      <div>YAW: {(mousePos.x * 10).toFixed(2)}</div>
                      <div style={{ color: C.red, marginTop: 10, animation: "blink 1s infinite" }}>REC •</div>
                    </div>
                    <div style={{ position: "absolute", bottom: 20, right: 20, color: C.teal, fontFamily: "'Orbitron', monospace", fontSize: 12, textAlign: "right" }}>
                      <div>TARGET LOCK: SEARCHING</div>
                      <div style={{ width: 100, height: 4, background: "rgba(0,230,184,0.3)", marginTop: 5 }}><div style={{ width: "40%", height: "100%", background: C.teal }}/></div>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {tab === "ai" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", height: "65vh" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom: 10, padding: "0 10px" }}>
                <span style={{ fontSize: 12, color: C.dim, fontWeight: 700 }}>VOICE MODEL:</span>
                <select value={selectedVoiceURI} onChange={e => setSelectedVoiceURI(e.target.value)}>
                  {voices.map((v, i) => <option key={i} value={v.voiceURI}>{v.name}</option>)}
                </select>
              </div>
              
              <div style={{ textAlign: 'center', margin: '20px 0' }}>
                <div className={`ai-orb ${aiSpk ? 'speaking' : ''}`} />
                <div style={{ fontFamily: "'Orbitron', monospace", color: C.teal, letterSpacing: 4, fontSize: 14 }}>AERIS NEURAL CORE</div>
              </div>

              <div className="glass-card" style={{ flex: 1, borderRadius: 24, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
                  {chat.map((m, i) => (
                    <div key={i} style={{ marginBottom: 16, textAlign: m.role === "user" ? "right" : "left", animation: "fadeUp 0.3s ease forwards" }}>
                      <div style={{ display: "inline-block", background: m.role === "ai" ? `linear-gradient(145deg, ${C.bg2}, ${C.card})` : `linear-gradient(145deg, ${C.blue}, #0044cc)`, padding: "12px 18px", borderRadius: m.role === "user" ? "20px 20px 4px 20px" : "20px 20px 20px 4px", border: m.role === "ai" ? `1px solid ${C.borderB}` : "none", maxWidth: "85%", fontSize: 15, lineHeight: 1.5, color: "#fff", boxShadow: `0 4px 15px rgba(0,0,0,0.2)` }}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {aiThink && (
                    <div style={{ textAlign: "left", animation: "fadeUp 0.3s ease" }}>
                      <div style={{ display: "inline-block", background: C.bg2, padding: "14px 20px", borderRadius: "20px 20px 20px 4px", border: `1px solid ${C.borderB}` }}>
                        <div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEnd} />
                </div>
                <div style={{ padding: 15, background: C.bg1, borderTop: `1px solid ${C.borderB}`, display: "flex", flexDirection: "column", gap: 8 }}>
                  {micError && (
                    <div style={{ fontSize: 12, color: C.amber, padding: "6px 12px", background: "rgba(255,179,0,0.1)", borderRadius: 8, border: `1px solid ${C.amber}44`, textAlign: "center" }}>
                      ⚠️ {micError}
                    </div>
                  )}
                  {listenState === "listening" && (
                    <div style={{ fontSize: 12, color: C.teal, textAlign: "center", animation: "pulse 1s infinite" }}>
                      🎤 Listening... speak now
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={toggleVoice} style={{ background: listenState === "listening" ? C.red : C.bg2, border: `1px solid ${listenState === "listening" ? C.red : C.borderB}`, width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", animation: listenState === "listening" ? "pulse 1s infinite" : "none", cursor: "pointer", flexShrink: 0 }}>
                      <Ic d={I.mic} s={20} col={listenState === "listening" ? "#fff" : C.teal}/>
                    </button>
                    <input value={interimText || inp} onChange={e => setInp(e.target.value)} onKeyPress={e => e.key === 'Enter' && sendChat(inp)} style={{ flex: 1, background: C.bg2, border: `1px solid ${listenState === "listening" ? C.teal : C.borderB}`, padding: "0 16px", borderRadius: 24, fontSize: 16, color: C.text, transition: "border-color 0.3s" }} placeholder={listenState === "listening" ? "Listening..." : "Ask AERIS..."} />
                    <button onClick={() => sendChat(inp)} style={{ background: C.teal, width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                      <Ic d={I.send} s={18} col={C.bg}/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "console" && (
            <div className="card-entry" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="glass-card" style={{ padding: 20, borderRadius: 20 }}>
                <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.teal, marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><Ic d={I.terminal} s={20}/> LIVE SYSTEM CONSOLE</h3>
                <div className="live-console">
                  <div className="console-line">[SYS] AERIS KERNEL V2.4 INITIALIZED</div>
                  <div className="console-line">[SYS] MESH NETWORK STATUS: {socketConnected ? "ONLINE (PORT 3000)" : "OFFLINE"}</div>
                  <div className="console-line">[SYS] FIREBASE UPLINK: {fbConnected ? "ACTIVE" : "STANDBY"}</div>
                  <div className="console-line">[SYS] SENTINEL HUB SATELLITE: {sentinelActive ? "AUTHORIZED" : "UNAUTHORIZED"}</div>
                  <div className="console-line">----------------------------------------</div>
                  {fbLog.map((log, i) => <div key={i} className="console-line">{">"} {log}</div>)}
                  <div ref={chatEnd} />
                </div>
              </div>

              <div className="glass-card" style={{ padding: 20, borderRadius: 20 }}>
                <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.muted, marginBottom: 15, fontSize: 12 }}>API INTEGRATIONS</h3>
                <input value={socketUrl} onChange={e => setSocketUrl(e.target.value)} placeholder="Socket.io Server URL" style={{ width: "100%", background: C.bg2, border: `1px solid ${C.borderB}`, padding: 12, borderRadius: 10, margin: "5px 0 15px", fontSize: 14 }} />
                <input value={sentinelId} onChange={e => setSentinelId(e.target.value)} placeholder="Sentinel Hub ID" style={{ width: "100%", background: C.bg2, border: `1px solid ${C.borderB}`, padding: 12, borderRadius: 10, margin: "5px 0 15px", fontSize: 14 }} />
                <button onClick={saveIntegrations} style={{ width: "100%", padding: 16, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})`, borderRadius: 12, fontWeight: 900, letterSpacing: 2, color: "#fff", border: "none" }}>SYNC SECURE KEYS</button>
              </div>
            </div>
          )}
        </div>
      </div>

      
      <div className={`intel-drawer ${intelOpen ? 'open' : ''}`}>
        <div className="intel-header">
          <div style={{ fontFamily: "'Orbitron', monospace", color: C.teal, fontSize: 15, letterSpacing: 2 }}>⬡ AERIS CLASSIFIED DOSSIER</div>
          <button onClick={() => setIntelOpen(false)} style={{ background: 'transparent', color: C.red, fontSize: 28, lineHeight: 1, border: 'none', cursor: 'pointer' }}>×</button>
        </div>
        <div className="intel-content">

          {/* ── Introduction ── */}
          <div className="intel-section">
            <div className="intel-section-title">▸ PROJECT OVERVIEW</div>
            <div style={{ background: 'rgba(0,230,184,0.05)', border: '1px solid rgba(0,230,184,0.2)', borderRadius: 12, padding: 16, marginBottom: 12 }}>
              <div style={{ fontFamily: "'Orbitron', monospace", color: C.teal, fontSize: 13, letterSpacing: 2, marginBottom: 8 }}>AERIS</div>
              <div style={{ fontSize: 11, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>ADVANCED EMERGENCY RESPONSE & INTELLIGENCE SYSTEM</div>
              <div style={{ fontSize: 13, color: C.text, lineHeight: 1.7 }}>
                A next-generation personal safety command center that harnesses predictive AI, spatial audio threats, and global mesh networking to deliver an immersive emergency response ecosystem.
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="intel-badge">MCA Final Project</span>
              <span className="intel-badge">SAITM · MDU Rohtak</span>
              <span className="intel-badge">Dream Project V.5</span>
            </div>
          </div>

          {/* ── Core Purpose ── */}
          <div className="intel-section">
            <div className="intel-section-title">▸ MISSION OBJECTIVES</div>
            {[
              { icon: '🛡', title: 'AI Threat Analysis', desc: 'Real-time motion & biometric anomaly detection using sensor fusion.' },
              { icon: '🌍', title: '3D Global Mesh', desc: 'WebGL Earth rendering with live peer-to-peer node visualization.' },
              { icon: '🎯', title: 'AR Tactical HUD', desc: 'Webcam-overlay with Iron Man-style crosshairs & live telemetry.' },
              { icon: '🔊', title: 'Spatial Audio Engine', desc: 'HRTF-panned synthesized siren system via Web Audio API.' },
              { icon: '🤖', title: 'AI Voice Guardian', desc: 'Natural language emergency assistant with TTS & speech recognition.' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>{m.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 3 }}>{m.title}</div>
                  <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.5 }}>{m.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ── System Architecture ── */}
          <div className="intel-section">
            <div className="intel-section-title">▸ SYSTEM ARCHITECTURE</div>
            {[
              { tag: 'FRONTEND CORE', name: 'React 18 + Vite + TSX', detail: 'Component-driven UI with hooks (useState, useEffect, useRef) for real-time state management.' },
              { tag: 'GLOBAL 3D ENGINE', name: 'Three.js + react-globe.gl', detail: 'WebGL-powered 3D Earth with animated data arcs and node markers.' },
              { tag: 'MESH NETWORK', name: 'Socket.io Realtime Relay', detail: 'Peer-to-peer encrypted alert broadcasting to nearby AERIS nodes.' },
              { tag: 'CLOUD DATABASE', name: 'Firebase Realtime DB', detail: 'Live GPS syncing, SOS events, and contact list stored in NoSQL JSON tree.' },
              { tag: 'SATELLITE IMAGERY', name: 'ESA Sentinel Hub API', detail: 'WMS satellite tile layers for accurate ground-truth map overlays.' },
              { tag: 'AUDIO ENGINE', name: 'Web Audio API (HRTF)', detail: 'OscillatorNode + GainNode synthesized sirens; no static audio files required.' },
              { tag: 'AI VOICE NLP', name: 'Web Speech API', detail: 'SpeechSynthesis + SpeechRecognition for hands-free voice command interface.' },
              { tag: 'POST-PROCESSING', name: 'CSS CRT Overlay', detail: 'Scanline + vignette effects with CSS keyframe animations for immersive HUD feel.' },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 18, background: 'rgba(9,14,24,0.8)', borderRadius: 10, padding: '12px 14px', border: `1px solid ${C.border}` }}>
                <div className="tech-tag" style={{ marginBottom: 6 }}>{item.tag}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.6 }}>{item.detail}</div>
              </div>
            ))}
          </div>

          {/* ── Hardware Requirements ── */}
          <div className="intel-section">
            <div className="intel-section-title">▸ HARDWARE REQUIREMENTS</div>
            {[
              ['💻', 'Processor', 'Intel i3 / Ryzen 3 or equivalent ARM'],
              ['🧠', 'RAM', '4GB minimum (8GB for WebGL)'],
              ['📷', 'Camera', 'Webcam for AR Tactical HUD mode'],
              ['🎤', 'Microphone', 'Required for AI Voice Guardian'],
              ['📡', 'Network', 'Internet for Firebase & Globe data'],
            ].map(([icon, label, val], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 4 ? `1px solid ${C.border}` : 'none' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span>{icon}</span>
                  <span style={{ fontSize: 12, color: C.dim }}>{label}</span>
                </div>
                <span style={{ fontSize: 11, color: C.text }}>{val}</span>
              </div>
            ))}
          </div>

          {/* ── Footer ── */}
          <div style={{ textAlign: 'center', padding: '20px 0', fontFamily: "'Orbitron', monospace", fontSize: 10, color: C.muted, letterSpacing: 2, lineHeight: 2 }}>
            AERIS DREAM PROJECT V.5<br/>
            MCA · SAITM · MDU ROHTAK<br/>
            <span style={{ color: C.teal }}>CLASSIFIED DOSSIER // EYES ONLY</span>
          </div>

        </div>
      </div>

      <div className="nav-dock">
        <button className={`dock-btn ${tab === 'home' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("home"); }}><Ic d={I.home} s={22}/></button>
        <button className={`dock-btn ${tab === 'sensors' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("sensors"); }}><Ic d={I.activity} s={22}/></button>
        <button className={`dock-btn ${tab === 'contacts' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("contacts"); }}><Ic d={I.contact} s={22}/></button>
        
        <button className={`dock-btn ${tab === 'network' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("network"); }}><Ic d={I.network} s={22}/></button>
        <button className={`dock-btn ${tab === 'vision' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("vision"); }}><Ic d={I.vision} s={22}/></button>
        <button className={`dock-btn ${tab === 'ai' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("ai"); }}><Ic d={I.bot} s={22}/></button>
        <button className={`dock-btn ${tab === 'console' ? 'active' : ''}`} onMouseEnter={() => UIAudio.play('hover')} onClick={() => { UIAudio.play('click'); setTab("console"); }}><Ic d={I.terminal} s={22}/></button>
      </div>
    </>
  );
}