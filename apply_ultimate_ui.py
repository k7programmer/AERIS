import re

path = r'c:\Users\Karthik\OneDrive\Documents\aeris - the helper\remixed-16c31e31.tsx'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update CSS
css_additions = '''
/* Ultimate Holographic Dock */
.nav-dock {
  position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
  background: rgba(6, 10, 18, 0.75); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(0, 230, 184, 0.3); border-radius: 40px;
  display: flex; gap: 15px; padding: 10px 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.8), inset 0 0 15px rgba(0, 230, 184, 0.1);
  z-index: 1000;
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
'''
if "Ultimate Holographic Dock" not in content:
    content = content.replace('/* Jaw-Dropping UI CSS */', css_additions + '\n/* Jaw-Dropping UI CSS */')


# 2. Update Icons
icons_add = '''
  contact: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  cpu: "M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3",
  terminal: "M4 17l6-6-6-6M12 19h8",
  siren: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  bot: "M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h2a2 2 0 0 1 2 2v2h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1V9a2 2 0 0 1 2-2h2V5.73A2 2 0 0 1 12 2z",
  call: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
'''
if "terminal:" not in content:
    content = content.replace('user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",', icons_add)


# 3. Dynamic Threat Analysis and new Tabs 
# We need to replace everything inside <div style={{ padding: 16 }}> to the end of the parallax wrapper

dynamic_ui = '''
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
              <h3 style={{ fontFamily: "'Orbitron', monospace", color: C.teal, paddingLeft: 10, display: "flex", alignItems: "center", gap: 10 }}><Ic d={I.contact} s={20}/> SECURE CONTACTS</h3>
              {contacts.map(c => (
                <div key={c.id} className="glass-card" style={{ padding: 20, borderRadius: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: C.dim, background: C.bg2, padding: "4px 8px", borderRadius: 10 }}>PRIORITY {c.pri}</div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href={`tel:${c.phone}`} style={{ flex: 1, background: `linear-gradient(145deg, ${C.bg2}, ${C.borderB})`, border: `1px solid ${C.border}`, padding: 12, borderRadius: 12, display: "flex", justifyContent: "center", textDecoration: "none", color: C.text }}><Ic d={I.call} s={20} col={C.teal}/></a>
                    <a href={`sms:${c.phone}?body=${sosMsg()}`} style={{ flex: 1, background: `linear-gradient(145deg, ${C.bg2}, ${C.borderB})`, border: `1px solid ${C.border}`, padding: 12, borderRadius: 12, display: "flex", justifyContent: "center", textDecoration: "none", color: C.text }}><Ic d={I.sms} s={20} col={C.blue}/></a>
                    <a href={`https://wa.me/${c.phone.replace('+','')}?text=${sosMsg()}`} target="_blank" rel="noreferrer" style={{ flex: 1, background: `linear-gradient(145deg, ${C.bg2}, ${C.borderB})`, border: `1px solid ${C.border}`, padding: 12, borderRadius: 12, display: "flex", justifyContent: "center", textDecoration: "none", color: C.text }}><Ic d={I.whatsapp} s={20} col="#25D366"/></a>
                  </div>
                </div>
              ))}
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
                <div style={{ padding: 15, background: C.bg1, borderTop: `1px solid ${C.borderB}`, display: "flex", gap: 10 }}>
                  <button onClick={toggleVoice} style={{ background: listenState === "listening" ? C.red : C.bg2, border: `1px solid ${listenState === "listening" ? C.red : C.borderB}`, width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", animation: listenState === "listening" ? "pulse 1s infinite" : "none" }}>
                    <Ic d={I.mic} s={20} col={listenState === "listening" ? "#fff" : C.teal}/>
                  </button>
                  <input value={inp} onChange={e => setInp(e.target.value)} onKeyPress={e => e.key === 'Enter' && sendChat(inp)} style={{ flex: 1, background: C.bg2, border: `1px solid ${C.borderB}`, padding: "0 16px", borderRadius: 24, fontSize: 16 }} placeholder="Ask AERIS..." />
                  <button onClick={() => sendChat(inp)} style={{ background: C.teal, width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Ic d={I.send} s={18} col={C.bg}/>
                  </button>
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
                  {fbLog.map((log, i) => <div key={i} className="console-line">> {log}</div>)}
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

        <div className="nav-dock">
          <button className={`dock-btn ${tab === 'home' ? 'active' : ''}`} onClick={() => setTab("home")}><Ic d={I.home} s={22}/></button>
          <button className={`dock-btn ${tab === 'sensors' ? 'active' : ''}`} onClick={() => setTab("sensors")}><Ic d={I.activity} s={22}/></button>
          <button className={`dock-btn ${tab === 'contacts' ? 'active' : ''}`} onClick={() => setTab("contacts")}><Ic d={I.contact} s={22}/></button>
          <button className={`dock-btn ${tab === 'ai' ? 'active' : ''}`} onClick={() => setTab("ai")}><Ic d={I.bot} s={22}/></button>
          <button className={`dock-btn ${tab === 'console' ? 'active' : ''}`} onClick={() => setTab("console")}><Ic d={I.terminal} s={22}/></button>
        </div>
      </div>
    </>
  );
}
'''

content = re.sub(r'\{\/\*\s*Threat Predictive Graph\s*\*\/\}.*?<\/div>\s*<\/>\s*\);\s*\}', dynamic_ui.strip(), content, flags=re.DOTALL)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("AERIS Ultimate UI Update Complete.")
