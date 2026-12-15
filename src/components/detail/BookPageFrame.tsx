import type { ReactNode } from 'react';

export function BookPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="detail-book">
      <div className="detail-book__content">{children}</div>
    </div>
  );
}
