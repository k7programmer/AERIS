import re

path = r'c:\Users\Karthik\Downloads\remixed-16c31e31.tsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update gCss for new 3D animations and parallax support
new_css = '''/* Jaw-Dropping UI CSS */
@keyframes bioScan { 0% { top: -10%; opacity: 0; } 50% { opacity: 1; box-shadow: 0 0 40px #00e6b8; } 100% { top: 110%; opacity: 0; } }
@keyframes bioPulse { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.1); opacity: 1; box-shadow: 0 0 50px rgba(0,230,184,0.5); } }
@keyframes droneLaunch { 0% { transform: translateY(100px) scale(0.5); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
@keyframes droneHover { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }

.aeris-logo-3d {
  font-family: 'Orbitron', monospace;
  font-size: 38px;
  font-weight: 900;
  color: #fff;
  text-shadow: 0 5px 15px rgba(0,0,0,0.5), 0 0 20px #00e6b8, 0 0 40px #1a66ff;
  letter-spacing: 6px;
  transition: transform 0.3s ease, text-shadow 0.3s ease;
  cursor: none !important;
}
.aeris-logo-3d:hover {
  transform: scale(1.08) rotateX(10deg);
  text-shadow: 0 10px 25px rgba(0,0,0,0.6), 0 0 30px #00e6b8, 0 0 60px #1a66ff, 0 0 100px #bf00ff;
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
'''

# We inject the new CSS just before the closing backtick of gCss
content = content.replace('/* 3D Glassmorphism Cards */', new_css + '\n/* 3D Glassmorphism Cards */')

# 2. Update AERIS component state to support Biometric Login and Parallax
state_injection = '''
  const [bioUnlocked, setBioUnlocked] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20, // max 20deg tilt
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) {
        setVoices(v);
        if (!selectedVoiceURI) setSelectedVoiceURI(v[0].voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [selectedVoiceURI]);
'''
content = content.replace('const [sentinelLoaded, setSentinelLoaded] = useState(false);', 'const [sentinelLoaded, setSentinelLoaded] = useState(false);\n' + state_injection)

# 3. Add Biometric Loading Screen & Parallax Wrapper
biometric_screen = '''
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
'''
content = content.replace('/* ════════════════════════════════════ ONBOARDING ════════════════════════════════════ */', '/* ════════════════════════════════════ BIOMETRIC ════════════════════════════════════ */\n' + biometric_screen + '\n/* ════════════════════════════════════ ONBOARDING ════════════════════════════════════ */')

# 4. Wrap main app in Parallax wrapper and add Drone UI
drone_dispatch = '''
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
'''
content = content.replace('<DataStream />', '<DataStream />\n' + drone_dispatch)

content = content.replace(
    '<div style={{ maxWidth:900, margin:"0 auto", minHeight:"100vh", background:"transparent", display:"flex", flexDirection:"column", position:"relative", zIndex:1, boxShadow:"0 0 50px rgba(0,0,0,0.5)" }}>',
    '<div className="parallax-wrapper" style={{ transform: `rotateX(${-mousePos.y}deg) rotateY(${mousePos.x}deg)`, maxWidth:900, margin:"0 auto", minHeight:"100vh", background:"transparent", display:"flex", flexDirection:"column", position:"relative", zIndex:1, boxShadow:"0 0 50px rgba(0,0,0,0.5)" }}>'
)

# 5. Fix Header (Huge AERIS 3D logo, remove v5)
content = content.replace(
    '<div style={{ fontFamily:"\'Orbitron\',monospace", fontSize:24, fontWeight:900, color:C.text, letterSpacing:4 }}>AERIS <span style={{fontSize:12,color:C.teal}}>v5</span></div>',
    '<div className="aeris-logo-3d">AERIS</div>'
)

# 6. Add AI Threat Predictive Graphing
threat_graph = '''
          {/* Threat Predictive Graph */}
          <div className="glass-card" style={{ borderRadius:24, padding:24, position:"relative", zIndex:2, marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <Ic d={I.shield} s={20} col={C.teal}/>
              <span style={{ fontSize:16, fontWeight:700, color:C.text, letterSpacing:1 }}>AI THREAT ANALYSIS</span>
            </div>
            <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:80, borderBottom:`1px solid ${C.borderB}`, paddingBottom:10 }}>
              {[30, 45, 20, 60, 80, 50, 20, 90, 40, 70, 30, 50].map((h, i) => (
                <div key={i} style={{ flex: 1, background: h > 75 ? C.red : h > 50 ? C.amber : C.teal, height: `${h}%`, borderRadius: 4, opacity: 0.8, animation: `pulse ${1 + Math.random()}s infinite` }}/>
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:10, fontSize:12, color:C.dim, fontWeight:700 }}>
              <span>CURRENT: SAFE</span>
              <span style={{ color:C.teal }}>SYSTEM NOMINAL</span>
            </div>
          </div>
'''
content = content.replace('{/* ── Top stats ── */}', threat_graph + '\n          {/* ── Top stats ── */}')

# 7. Add Voice Selector to AI Voice Tab
voice_selector = '''
          <div style={{ display:"flex", alignItems:"center", gap:12, marginTop: 10 }}>
            <span style={{ fontSize: 12, color: C.dim, fontWeight: 700 }}>VOICE MODEL:</span>
            <select value={selectedVoiceURI} onChange={e => setSelectedVoiceURI(e.target.value)}>
              {voices.map((v, i) => <option key={i} value={v.voiceURI}>{v.name}</option>)}
            </select>
          </div>
'''
content = content.replace('<div style={{ fontSize:12, color:C.dim }}>Ready — tap mic or type</div>', '<div style={{ fontSize:12, color:C.dim }}>Ready — tap mic or type</div>\n' + voice_selector)

# 8. Wire up Voice Selector to TTS
tts_injection = '''
  say(text, cb) {
    if (!window.speechSynthesis) { cb?.(); return; }
    this.queue.push({ text, cb });
    if (!this.speaking) this._next();
  },
  _next() {
    if (!this.queue.length) { this.speaking = false; return; }
    this.speaking = true;
    const { text, cb } = this.queue.shift();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.05; u.pitch = 0.95;
    
    // Inject selected voice from global window object if available (hacky but works for this scope)
    if (window._selectedVoiceURI) {
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find(v => v.voiceURI === window._selectedVoiceURI);
      if (match) u.voice = match;
    }

    u.onend = () => { cb?.(); this._next(); };
    u.onerror = () => { cb?.(); this._next(); };
    window.speechSynthesis.speak(u);
  }
'''
content = re.sub(r'say\(text, cb\) \{.*?_next\(\) \{.*?\}', tts_injection, content, flags=re.DOTALL)

# Inject window._selectedVoiceURI sync
content = content.replace('const [selectedVoiceURI, setSelectedVoiceURI] = useState("");', 'const [selectedVoiceURI, setSelectedVoiceURI] = useState("");\n  useEffect(() => { window._selectedVoiceURI = selectedVoiceURI; }, [selectedVoiceURI]);')


with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Done")
