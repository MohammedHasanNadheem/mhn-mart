import { Icon } from '../ui/Icon';

import { rolePages, roleLabels } from '../../shared/permissions';
import { brand } from '../../shared/brand';

export function Sidebar({ page, setPage, user, onLogout, onSettings, onHelp }) {
  const nav = [['Dashboard', 'grid'], ['Purchases', 'cart'], ['Sales', 'sales'], ['Stock', 'stock'], ['Parties', 'users'], ['Reports', 'chart'], ['Admin', 'admin']].filter(([label]) => rolePages[user.role]?.includes(label));
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">{brand.monogram}</div><div><strong>{brand.name}</strong><span>{brand.subtitle}</span></div></div>
    <div className="shop-card"><div className="shop-avatar">{user.initials}</div><div><strong>{user.name}</strong><span>{roleLabels[user.role]}</span></div><span className="online-dot" /></div>
    <nav>{nav.map(([label, icon]) => <button key={label} className={page === label ? 'active' : ''} onClick={() => setPage(label)}><Icon name={icon} /><span>{label}</span></button>)}</nav>
    <div className="sidebar-bottom"><button onClick={onSettings}><Icon name="settings" /><span>Settings</span></button><button onClick={onLogout}><Icon name="close" /><span>Sign out</span></button><button className="help-card" onClick={onHelp}><span className="help-icon">?</span><div><strong>Need help?</strong><small>Talk to our team</small></div><Icon name="arrow" /></button></div>
  </aside>;
}
