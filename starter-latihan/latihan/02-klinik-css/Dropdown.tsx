import { useState } from 'react';
import './klinik.css';

interface Props {
  label: string;
  items: string[];
  onSelect?: (item: string) => void;
}

export function Dropdown({ label, items, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div className="dropdown">
      <button type="button" className="cf-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {label} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul role="menu" className="dropdown-menu">
          {items.map(item => (
            <li key={item} role="none">
              <button type="button" role="menuitem" onClick={() => { onSelect?.(item); setOpen(false); }}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
