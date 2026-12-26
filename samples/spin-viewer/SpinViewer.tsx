// Copyright (c) 2026 Calvin (Yuchen) Li. All rights reserved. For reading only: see LICENSE.
// A small part of Cloakroom. Cloakroom itself is private and is not in this repository.

"use client";

import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

interface SpinViewerProps {
  frames: string[];
  alt: string;
}

/** Shows one frame of a full turn; dragging across the image once turns the model all the way round. */
export function SpinViewer({ frames, alt }: SpinViewerProps): React.JSX.Element {
  const [position, setPosition] = useState(0);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const drag = useRef<{ x: number; position: number } | null>(null);
  const count = frames.length;
  const index = ((Math.round(position) % count) + count) % count;

  useEffect(() => {
    let mounted = true;
    Promise.allSettled(
      frames.map((src) => {
        const image = new Image();
        image.src = src;
        return image.decode();
      }),
    ).then(() => mounted && setReady(true));
    return () => {
      mounted = false;
    };
  }, [frames]);

  // One slow turn on arrival shows that the picture can move.
  useEffect(() => {
    if (!ready || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setPosition((current) => {
        if (current >= count) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 80);
    return () => window.clearInterval(timer);
  }, [ready, touched, count]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, position };
    setTouched(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!drag.current) {
      return;
    }
    const moved = (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
    setPosition(drag.current.position - moved * count);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    if (step) {
      event.preventDefault();
      setTouched(true);
      setPosition((current) => current + step);
    }
  }

  return (
    <div
      className="spin"
      role="slider"
      tabIndex={0}
      aria-label={`${alt}. Drag or use the arrow keys to turn.`}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round((index / count) * 360)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      onKeyDown={handleKeyDown}
    >
      {/* Frames swap many times a second, so next/image would only add overhead. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="stage-image" src={frames[index]} alt="" draggable={false} />
      {touched ? null : <span className="spin-hint">Drag to turn</span>}
    </div>
  );
}
