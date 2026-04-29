import re

path = r'c:\Users\Karthik\OneDrive\Documents\aeris - the helper\remixed-16c31e31.tsx'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update background and add ambient orbs CSS
old_body_css = '''body,html{
  background-color: transparent;
  background-image: 
    linear-gradient(rgba(0, 230, 184, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 230, 184, 0.03) 1px, transparent 1px);
  background-size: 30px 30px;
  font-family:'Rajdhani',sans-serif;
  overflow-x:hidden;
  color:${C.text};
  scroll-behavior: smooth;
  perspective: 1000px;
}'''

new_body_css = '''body,html{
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
}'''

content = content.replace(old_body_css, new_body_css)

# 2. Update Glassmorphism Hover
old_hover = '''box-shadow: -10px 15px 30px rgba(0,0,0,0.5), 0 0 15px rgba(0, 230, 184, 0.1);
  border-color: rgba(0, 230, 184, 0.4);'''
new_hover = '''box-shadow: inset 0 0 20px rgba(0, 230, 184, 0.05), -10px 15px 30px rgba(0,0,0,0.6), 0 0 25px rgba(0, 230, 184, 0.3);
  border-color: rgba(0, 230, 184, 0.8);'''
content = content.replace(old_hover, new_hover)

# 3. Add Deep Space Background to Globe
globe_injection = 'backgroundColor="rgba(0,0,0,0)"\n            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"'
content = content.replace('backgroundColor="rgba(0,0,0,0)"', globe_injection)

# 4. Inject ambient orbs into the Parallax Wrapper
orbs = '''<div className="ambient-orb" style={{ top: '10%', left: '10%', width: 500, height: 500, background: 'rgba(0, 230, 184, 0.05)' }} />
        <div className="ambient-orb" style={{ bottom: '10%', right: '10%', width: 600, height: 600, background: 'rgba(26, 102, 255, 0.04)' }} />
        <ThreatRadar />'''
content = content.replace('<ThreatRadar />', orbs)

# 5. Add staggered entry animations to the cards
content = content.replace('className="glass-card"', 'className="glass-card card-entry"')


with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Aesthetics upgraded successfully.")
