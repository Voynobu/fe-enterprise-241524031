import { useState } from 'react';
import { DECLINE_REASONS } from '@/domain/claim';
import './gaya.css';

interface Props {
  onSubmit: (value: { reason: string; note: string }) => void;
}

// Bekerja dengan mouse... tapi coba pakai keyboard saja.
export function DeclineDialog({ onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!reason) {
      setError('Alasan wajib dipilih');
      return;
    }
    onSubmit({ reason, note });
    setOpen(false);
  };

  return (
    <>
      <div className="btn btn-danger" onClick={() => setOpen(true)}>
        Decline
      </div>

      {open && (
        <div className="modal">
          <div className="modal-title">Decline klaim</div>

          <select value={reason} onChange={e => setReason(e.target.value)}>
            <option value="">Pilih alasan…</option>
            {DECLINE_REASONS.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
          {error && <div className="error">{error}</div>}

          <input placeholder="Catatan" value={note} onChange={e => setNote(e.target.value)} />

          <div className="modal-actions">
            <button onClick={() => setOpen(false)}>Batal</button>
            <div className="btn btn-danger" onClick={submit}>
              Kirim
            </div>
          </div>
        </div>
      )}
    </>
  );
}
