'use client';

import { useRef, useState, type PointerEvent, type ReactNode } from 'react';


/** A strip that scrolls sideways, by wheel, keyboard, touch or dragging with a mouse. */
export default function DragStrip({ children, label }: { children: ReactNode; label: string }) {
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };
  return (
    <div
      className={dragging ? 'strip dragging' : 'strip'}
      tabIndex={0}
      role="group"
      aria-label={label}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {children}
    </div>
  );
}
