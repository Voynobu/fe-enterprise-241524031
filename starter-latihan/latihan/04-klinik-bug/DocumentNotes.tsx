import { useState } from 'react';

interface Doc {
  id: string;
  name: string;
}

export function DocumentNotes({ docs: initialDocs }: { docs: Doc[] }) {
  const [docs, setDocs] = useState(initialDocs);
  return (
    <ul>
      {docs.map((doc, index) => (
        <li key={index}>
          <span>{doc.name}</span>
          <input aria-label={`Catatan ${doc.name}`} />
          <button type="button" onClick={() => setDocs(ds => ds.filter(d => d.id !== doc.id))}>
            Hapus {doc.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
