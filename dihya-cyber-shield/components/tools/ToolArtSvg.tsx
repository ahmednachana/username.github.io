/** Inline SVG illustrations per security tool — always render, no network */

const stroke = "#2B7EFE";
const glow = "#00E5A0";

export function ToolArtSvg({ toolId, className = "" }: { toolId: string; className?: string }) {
  const props = { className: `h-full w-full ${className}`, viewBox: "0 0 320 200", fill: "none", xmlns: "http://www.w3.org/2000/svg" };

  switch (toolId) {
    case "url":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M40 100h240" stroke={stroke} strokeWidth="2" strokeDasharray="8 4" opacity="0.4" />
          <circle cx="160" cy="100" r="48" stroke={glow} strokeWidth="2" />
          <path d="M130 100h60M160 70v60" stroke={glow} strokeWidth="2" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="12" fontFamily="monospace">URL SCAN</text>
        </svg>
      );
    case "file":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M110 40h70l30 30v90H110V40z" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <path d="M180 40v30h30" stroke={stroke} strokeWidth="2" />
          <text x="145" y="115" fill={glow} fontSize="11" fontFamily="monospace">SHA256</text>
        </svg>
      );
    case "qr":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="100" y="40" width="120" height="120" stroke={glow} strokeWidth="2" fill="#15171C" />
          <rect x="115" y="55" width="30" height="30" fill={stroke} />
          <rect x="175" y="55" width="30" height="30" fill={stroke} />
          <rect x="115" y="115" width="30" height="30" fill={stroke} />
          <rect x="155" y="95" width="15" height="15" fill={glow} />
        </svg>
      );
    case "sandbox":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M80 150V70l80-40 80 40v80H80z" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <text x="160" y="105" textAnchor="middle" fill={glow} fontSize="14" fontFamily="monospace">AY</text>
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">BROWSER</text>
        </svg>
      );
    case "scam":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M160 50 L190 110 H130 Z" stroke="#FF3A4D" strokeWidth="2" fill="#FF3A4D22" />
          <text x="160" y="95" textAnchor="middle" fill="#FF3A4D" fontSize="22" fontFamily="monospace">!</text>
          <text x="160" y="150" textAnchor="middle" fill={stroke} fontSize="11" fontFamily="monospace">PHISHING</text>
        </svg>
      );
    case "password":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <circle cx="160" cy="90" r="35" stroke={glow} strokeWidth="2" />
          <rect x="125" y="125" width="70" height="40" rx="8" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <text x="160" y="150" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">AES-256</text>
        </svg>
      );
    case "email":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="70" y="60" width="180" height="100" rx="4" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <path d="M70 60l90 60 90-60" stroke={glow} strokeWidth="2" />
          <text x="160" y="130" textAnchor="middle" fill={glow} fontSize="9" fontFamily="monospace">SPF DKIM DMARC</text>
        </svg>
      );
    case "browser":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="60" y="45" width="200" height="120" rx="6" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <rect x="60" y="45" width="200" height="22" fill={stroke} opacity="0.3" />
          <circle cx="78" cy="56" r="4" fill="#FF3A4D" />
          <circle cx="92" cy="56" r="4" fill="#FFB74D" />
          <circle cx="106" cy="56" r="4" fill={glow} />
          <text x="160" y="115" textAnchor="middle" fill={glow} fontSize="10" fontFamily="monospace">HTTPS</text>
        </svg>
      );
    case "wifi":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M160 140v20M130 120q30-30 60 0M110 100q50-40 100 0M90 80q70-55 140 0" stroke={glow} strokeWidth="2" fill="none" />
          <circle cx="160" cy="145" r="6" fill={stroke} />
        </svg>
      );
    case "domain":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <circle cx="160" cy="95" r="50" stroke={stroke} strokeWidth="2" />
          <ellipse cx="160" cy="95" rx="50" ry="18" stroke={glow} strokeWidth="1.5" />
          <path d="M110 95h100" stroke={glow} strokeWidth="1" />
          <text x="160" y="165" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">WHOIS</text>
        </svg>
      );
    case "download":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M160 55v70M140 95l20 20 20-20" stroke={glow} strokeWidth="2.5" fill="none" />
          <rect x="110" y="130" width="100" height="12" rx="4" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <circle cx="160" cy="136" r="4" fill="#FFB74D" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">SAFE DL</text>
        </svg>
      );
    case "social":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="20" y="50" width="60" height="60" rx="12" fill="#1877F2" opacity="0.9" />
          <text x="50" y="88" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="700" fontFamily="Arial">f</text>
          <rect x="90" y="50" width="60" height="60" rx="12" fill="none" stroke="#DD2A7B" strokeWidth="3" />
          <circle cx="120" cy="80" r="14" fill="none" stroke="#F58529" strokeWidth="2" />
          <rect x="160" y="50" width="60" height="60" rx="12" fill="#0A1628" stroke="#25F4EE" strokeWidth="2" />
          <text x="190" y="88" textAnchor="middle" fill="#FE2C55" fontSize="22" fontFamily="monospace">♪</text>
          <rect x="230" y="50" width="60" height="60" rx="12" fill="#fff" />
          <path d="M248 68 L272 92 M272 68 L248 92" stroke="#0A0C10" strokeWidth="4" />
          <circle cx="160" cy="30" r="10" fill={glow} opacity="0.8" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">SOCIAL SCAN</text>
        </svg>
      );
    case "cybermap":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <ellipse cx="160" cy="95" rx="90" ry="45" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <ellipse cx="160" cy="95" rx="90" ry="45" stroke={glow} strokeWidth="1" opacity="0.4" />
          <circle cx="120" cy="85" r="5" fill="#FF3A4D" />
          <circle cx="190" cy="75" r="4" fill="#FFB74D" />
          <circle cx="175" cy="110" r="4" fill={glow} />
          <path d="M70 95h180" stroke={glow} strokeWidth="1" opacity="0.5" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">CYBER MAP</text>
        </svg>
      );
    case "assistant":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="100" y="50" width="120" height="90" rx="12" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <circle cx="135" cy="85" r="8" fill={glow} />
          <circle cx="185" cy="85" r="8" fill={glow} />
          <path d="M130 115q30 20 60 0" stroke={glow} strokeWidth="2" fill="none" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">AI ASSISTANT</text>
        </svg>
      );
    case "academy":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <path d="M60 130 L160 70 L260 130 L160 90 Z" stroke={glow} strokeWidth="2" fill="#15171C" />
          <rect x="90" y="130" width="140" height="30" stroke={stroke} strokeWidth="2" fill="#15171C" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">ACADEMY</text>
        </svg>
      );
    case "dashboard":
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <rect x="70" y="120" width="25" height="50" fill={glow} opacity="0.7" />
          <rect x="110" y="90" width="25" height="80" fill={stroke} opacity="0.7" />
          <rect x="150" y="70" width="25" height="100" fill={glow} opacity="0.9" />
          <rect x="190" y="100" width="25" height="70" fill="#FF3A4D" opacity="0.6" />
          <text x="160" y="168" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace">ANALYTICS</text>
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect width="320" height="200" fill="#0A0C10" />
          <text x="160" y="105" textAnchor="middle" fill={glow} fontSize="24" fontFamily="monospace">AY</text>
        </svg>
      );
  }
}
