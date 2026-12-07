import { useEffect, useRef } from "react";
export default function Dialog({ open, onClose, children }) {
  const r = useRef();
  useEffect(() => { const d = r.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close() }, [open]);
  return <dialog ref={r} onClose={onClose} onClick={e => e.target === r.current && onClose()}>
    <button className="x" aria-label="Close" onClick={onClose}>×</button>{open && children}
  </dialog>;
}
