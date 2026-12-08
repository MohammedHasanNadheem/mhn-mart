const glyphs = { grid: '▦', cart: '↘', sales: '↗', stock: '◈', users: '♙', chart: '⌁', settings: '⚙', bell: '♢', plus: '+', arrow: '→', close: '×', download: '↓', phone: '☎', admin: '⌘', chat: '◌' };
export function Icon({ name }) { return <span className={`icon icon-${name}`} aria-hidden="true">{glyphs[name] || '•'}</span>; }
