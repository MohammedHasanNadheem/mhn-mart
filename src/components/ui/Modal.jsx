import { brand } from '../../shared/brand';

export function Modal({ title, children, onClose }) {
  return <div className="modal-backdrop"><div className="modal"><div className="modal-heading"><div><p className="eyebrow">{brand.name}</p><h2>{title}</h2></div><button className="close-btn" onClick={onClose}>×</button></div>{children}</div></div>;
}
