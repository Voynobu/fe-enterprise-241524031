import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { DECLINE_REASONS } from '@/domain/claim';
import './gaya.css';

interface Props {
  onSubmit: (value: { reason: string; note: string }) => void;
}

export function DeclineDialog({ onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const reasonId = useId();
  const noteId = useId();
  const errorId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.hasAttribute('open')) {
      dialog.showModal();
    }
  }, [open]);

  const handleOpen = () => {
    setReason('');
    setNote('');
    setError('');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError('Alasan wajib dipilih');
      return;
    }
    onSubmit({ reason, note });
    closeDialog();
  };

  return (
    <>
      <button type="button" ref={triggerRef} className="btn btn-danger" onClick={handleOpen}>
        Decline
      </button>

      {open && (
        <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onClose={handleClose}>
          <h2 id={titleId} className="modal-title">
            Decline klaim
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <label htmlFor={reasonId}>
              Alasan
              <select
                id={reasonId}
                value={reason}
                onChange={e => {
                  setReason(e.target.value);
                  if (e.target.value) setError('');
                }}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
              >
                <option value="">Pilih alasan…</option>
                {DECLINE_REASONS.map(r => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
            {error && (
              <div id={errorId} className="error" role="alert">
                {error}
              </div>
            )}

            <label htmlFor={noteId}>
              Catatan
              <input
                id={noteId}
                placeholder="Catatan"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </label>

            <div className="modal-actions">
              <button type="button" className="btn" onClick={closeDialog}>
                Batal
              </button>
              <button type="submit" className="btn btn-danger">
                Kirim
              </button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
}
