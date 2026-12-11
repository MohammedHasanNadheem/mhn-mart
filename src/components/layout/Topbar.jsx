import { Icon } from '../ui/Icon';
import { brand } from '../../shared/brand';

export function Topbar({ page, isTamil, setIsTamil, user, onLogout, onNotifications }) {
  return <header className="topbar"><div className="mobile-brand"><div className="brand-mark">{brand.monogram}</div><strong>{brand.name}</strong></div><div className="breadcrumb"><span>{isTamil ? 'பணியிடம்' : 'Workspace'}</span><b>/</b><strong>{page}</strong></div><div className="top-actions"><button className="language-toggle" aria-label="Toggle language" onClick={() => setIsTamil(!isTamil)}>{isTamil ? 'EN' : 'தமிழ்'}</button><button className="notification" aria-label="Open notifications" onClick={onNotifications}><Icon name="bell" /><i /></button><div className="top-avatar">{user.initials}</div><span className="top-name">{user.name}</span><button className="top-logout" onClick={onLogout}>Sign out</button></div></header>;
}
