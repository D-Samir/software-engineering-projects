// Outline icons (24px grid, Lucide style) so there is no extra icon library to install.
const PATHS = {
  search: <><circle cx="11" cy="11" r="7.5" /><path d="m20.5 20.5-4.2-4.2" /></>,
  pin: <><path d="M19.5 10c0 5.6-7.5 11.5-7.5 11.5S4.5 15.6 4.5 10a7.5 7.5 0 0 1 15 0Z" /><circle cx="12" cy="10" r="2.7" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  calendar: <><rect x="3.5" y="4.5" width="17" height="16" rx="2.5" /><path d="M16 2.5v4M8 2.5v4M3.5 10h17" /></>,
  bell: <><path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.5 8.5 2.5 8.5h-17S6 15 6 8.5" /><path d="M10.2 20.5a2 2 0 0 0 3.6 0" /></>,
  plus: <path d="M5 12h14M12 5v14" />,
  check: <path d="M20 6.5 9.5 17 4 11.5" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 18l-6-6 6-6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  upload: <path d="M20.5 15v3.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V15M16.5 8 12 3.5 7.5 8M12 3.5V15" />,
  shield: <><path d="M12 21.5s7.5-3.6 7.5-9.5V5.5L12 2.5l-7.5 3V12c0 5.9 7.5 9.5 7.5 9.5" /><path d="M12 8v4.5M12 16h.01" /></>,
  box: <><path d="M20.5 8 12 3.5 3.5 8v8l8.5 4.5 8.5-4.5Z" /><path d="m3.5 8 8.5 4.5L20.5 8M12 12.5v8" /></>,
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20.5a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20.5a6.5 6.5 0 0 0-3.5-5.8" /></>,
  logout: <path d="M9 20.5H5.5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2H9M16 16.5l4.5-4.5L16 7.5M20.5 12H9" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>,
  image: <><rect x="3" y="3.5" width="18" height="17" rx="2.5" /><circle cx="9" cy="9.5" r="1.8" /><path d="m21 16-5-5-10 9.5" /></>,
  flag: <path d="M4.5 21.5V4M4.5 4.5h12l-2 4 2 4h-12" />,
  eyeOff: <><path d="m3 3 18 18M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.3 3.1M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.5-1.2" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  inbox: <><path d="M21.5 12.5h-6l-2 3h-3l-2-3h-6" /><path d="M5.5 5.5 2.5 12.5v6a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-6l-3-7a2 2 0 0 0-1.8-1H7.3a2 2 0 0 0-1.8 1Z" /></>,
  // categories
  headphones: <path d="M3.5 14h2.5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-.5a2 2 0 0 1-2-2v-7a8.5 8.5 0 0 1 17 0v7a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h2.5" />,
  idCard: <><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><circle cx="8.5" cy="11" r="2" /><path d="M14 10h4.5M14 14h3M5.5 16c.6-1.1 1.6-1.7 3-1.7s2.4.6 3 1.7" /></>,
  bottle: <><path d="M10 2.5h4v2.5l1.2 2.2V20a1.8 1.8 0 0 1-1.8 1.8h-2.8A1.8 1.8 0 0 1 8.8 20V7.2L10 5Z" /><path d="M8.8 11.5h6.4M8.8 16h6.4" /></>,
  calculator: <><rect x="4.5" y="2.5" width="15" height="19" rx="2.5" /><rect x="7.5" y="5.5" width="9" height="3.5" rx="1" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" /></>,
  plug: <path d="M12 22v-4.5M9 8V2.5M15 8V2.5M18 8v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z" />,
  key: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="m10.7 12.3 9.8-9.8M16.5 6.5l3 3M14 9l2 2" /></>,
  backpack: <><path d="M5 10a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v9.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" /><path d="M9.5 6V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V6M8.5 21.5V16a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v5.5M9 10.5h6" /></>,
  umbrella: <><path d="M21.5 12a9.5 9.5 0 0 0-19 0Z" /><path d="M12 12v7a2 2 0 0 0 4 0" /></>,
  mouse: <><rect x="6" y="2.5" width="12" height="19" rx="6" /><path d="M12 6.5v4" /></>,
  notebook: <><path d="M4.5 19.5a2.5 2.5 0 0 1 2.5-2.5h12.5V2.5H7a2.5 2.5 0 0 0-2.5 2.5Z" /><path d="M4.5 19.5A2.5 2.5 0 0 0 7 22h12.5v-5" /></>,
};

export default function Icon({ name, size = 20, stroke = 1.8, className = "", style }) {
  return (
    <svg className={"icon " + className} style={style} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] || PATHS.box}
    </svg>
  );
}
