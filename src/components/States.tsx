import React from 'react';
import { UseTableState } from '../hooks/useTable';

interface AsyncProps<T> {
  q: UseTableState<T>;
  children: (data: T[]) => React.ReactNode;
  empty?: string;
}

export function Async<T>({ q, children, empty = 'Nothing published yet.' }: AsyncProps<T>) {
  if (q.loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skel h-20" />
        ))}
      </div>
    );
  }

  if (q.error) {
    return <p className="rounded-xl border border-[#253016] p-4 text-sm">Couldn’t load: {q.error}</p>;
  }

  if (!q.data || !q.data.length) {
    return <p className="meta py-4">{empty}</p>;
  }

  return <>{children(q.data)}</>;
}
