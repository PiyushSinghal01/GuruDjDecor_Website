// Original illustrations used as gallery images. Replace with real photos via `src` in page.js.
const rnd = (i, m) => (i * 9301 + 49297) % m;

export default function Art({ kind }) {
  const scenes = {
    dj: (
      <>
        <defs><linearGradient id="gdj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0B4A" /><stop offset="1" stopColor="#0E0420" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#gdj)" />
        <polygon points="200,0 40,400 140,400" fill="#FF4FA3" opacity=".22" />
        <polygon points="200,0 360,400 260,400" fill="#35E0F0" opacity=".22" />
        <polygon points="200,0 165,400 235,400" fill="#FFC857" opacity=".18" />
        {[28, 282].map((x) => (
          <g key={x}>
            <rect x={x} y="230" width="90" height="210" rx="8" fill="#17131f" stroke="#C9A24D" strokeWidth="2" />
            <circle cx={x + 45} cy="285" r="15" fill="#2c2638" stroke="#C9A24D" />
            <circle cx={x + 45} cy="375" r="32" fill="#2c2638" stroke="#C9A24D" strokeWidth="2" />
            <circle cx={x + 45} cy="375" r="12" fill="#17131f" />
          </g>
        ))}
        <rect x="112" y="380" width="176" height="70" rx="8" fill="#2b2536" stroke="#C9A24D" />
        {[150, 250].map((x) => (
          <g key={x}><circle cx={x} cy="415" r="26" fill="#0d0a14" stroke="#FF4FA3" strokeWidth="3" /><circle cx={x} cy="415" r="5" fill="#FF4FA3" /></g>
        ))}
        <rect x="186" y="394" width="28" height="42" rx="4" fill="#17131f" />
      </>
    ),
    decor: (
      <>
        <defs><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F9E7BE" /><stop offset="1" stopColor="#E7B35C" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#gd)" />
        <path d="M70 470V210Q70 90 200 90Q330 90 330 210V470Z" fill="#6B1426" />
        <path d="M105 470V215Q105 125 200 125Q295 125 295 215V470Z" fill="#8E2238" stroke="#E7C679" strokeWidth="3" />
        <path d="M50 470V210Q50 70 200 70Q350 70 350 210V470" fill="none" stroke="#F28C1B" strokeWidth="14" strokeDasharray="1 15" strokeLinecap="round" />
        <path d="M50 470V210Q50 70 200 70Q350 70 350 210V470" fill="none" stroke="#FFD04D" strokeWidth="8" strokeDasharray="1 15" strokeDashoffset="8" strokeLinecap="round" />
        {[130, 170, 230, 270].map((x, i) => (
          <line key={x} x1={x} y1="100" x2={x} y2={150 + (i % 2) * 30} stroke="#F28C1B" strokeWidth="9" strokeDasharray="1 13" strokeLinecap="round" />
        ))}
        <rect x="30" y="440" width="340" height="40" fill="#5a0f20" />
        <rect x="140" y="370" width="120" height="70" rx="14" fill="#C9A24D" />
        <rect x="150" y="355" width="100" height="40" rx="12" fill="#E7C679" />
        {[80, 320].map((x) => (<g key={x}><rect x={x - 6} y="400" width="12" height="40" fill="#C9A24D" /><circle cx={x} cy="392" r="10" fill="#FFE08A" /></g>))}
      </>
    ),
    haldi: (
      <>
        <defs><linearGradient id="gh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFD84D" /><stop offset="1" stopColor="#E8921A" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#gh)" />
        <g stroke="#7A3B12" fill="none" strokeWidth="3">
          <circle cx="200" cy="230" r="125" /><circle cx="200" cy="230" r="95" /><circle cx="200" cy="230" r="42" />
          <circle cx="200" cy="230" r="110" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
          {Array.from({ length: 12 }).map((_, i) => (<ellipse key={i} cx="200" cy="160" rx="13" ry="34" transform={`rotate(${i * 30} 200 230)`} />))}
          {Array.from({ length: 12 }).map((_, i) => (<path key={i} d="M200 108Q214 90 200 78Q186 90 200 108" transform={`rotate(${i * 30 + 15} 200 230)`} />))}
        </g>
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 20 + i * 27, y = 420 + (rnd(i, 50) % 40);
          return (<g key={i}><circle cx={x} cy={y} r="19" fill="#E8571A" /><circle cx={x} cy={y} r="8" fill="#FFB627" /></g>);
        })}
      </>
    ),
    house: (
      <>
        <defs><linearGradient id="gho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F1745" /><stop offset="1" stopColor="#E88A3C" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#gho)" />
        <polygon points="60,230 200,110 340,230" fill="#3B1A2C" />
        <rect x="80" y="230" width="240" height="210" fill="#4A2234" />
        {[110, 250].map((x) => (<rect key={x} x={x} y="270" width="46" height="60" rx="3" fill="#FFD27A" />))}
        <path d="M172 440V350Q200 320 228 350V440Z" fill="#8E2238" />
        <path d="M40 215Q200 330 360 215" fill="none" stroke="#FFD27A" strokeWidth="7" strokeDasharray="1 16" strokeLinecap="round" />
        <path d="M60 250Q200 360 340 250" fill="none" stroke="#FF6FA8" strokeWidth="7" strokeDasharray="1 16" strokeLinecap="round" />
        <path d="M30 440H370" stroke="#F28C1B" strokeWidth="12" strokeDasharray="1 11" strokeLinecap="round" />
        <path d="M30 470H370" stroke="#FFD04D" strokeWidth="10" strokeDasharray="1 14" strokeLinecap="round" />
      </>
    ),
    party: (
      <>
        <defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7B3FE4" /><stop offset="1" stopColor="#FF8FB8" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#gp)" />
        <line x1="200" y1="0" x2="200" y2="62" stroke="#fff" strokeWidth="2" />
        <circle cx="200" cy="110" r="48" fill="#E9E6F5" />
        {[-30, 0, 30].map((d) => (<ellipse key={d} cx="200" cy="110" rx={Math.abs(d) ? 22 : 48} ry="48" fill="none" stroke="#9A8FC2" transform={d ? `rotate(${d} 200 110)` : ""} />))}
        {[70, 150].map((y) => (<line key={y} x1="152" y1={y + 10} x2="248" y2={y + 10} stroke="#9A8FC2" />))}
        {[["#FF4FA3", 70, 330], ["#35E0F0", 150, 380], ["#FFC857", 240, 340], ["#FF6B3D", 320, 390], ["#F5EEFF", 200, 420]].map(([c, x, y], i) => (
          <g key={i}><ellipse cx={x} cy={y} rx="34" ry="44" fill={c} /><path d={`M${x} ${y + 44}Q${x + 10} ${y + 90} ${x} 500`} stroke="#fff" fill="none" opacity=".7" /></g>
        ))}
        {Array.from({ length: 40 }).map((_, i) => (<rect key={i} x={rnd(i + 3, 390)} y={rnd(i + 11, 300) + 150} width="7" height="12" fill={["#FFC857", "#35E0F0", "#fff", "#FF4FA3"][i % 4]} transform={`rotate(${i * 37} ${rnd(i + 3, 390)} ${rnd(i + 11, 300) + 150})`} />))}
      </>
    ),
  };
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">{scenes[kind]}</svg>
  );
}
