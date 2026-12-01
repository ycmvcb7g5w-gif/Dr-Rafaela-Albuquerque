import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'label'>('default');
  const [labelText, setLabelText] = useState('');

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => {
      const ok = mediaQuery.matches && window.innerWidth >= 1024;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    window.addEventListener('resize', updateEnabled);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      mediaQuery.removeEventListener('change', updateEnabled);
      window.removeEventListener('resize', updateEnabled);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const animate = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelHost = target.closest('[data-cursor]') as HTMLElement | null;
      if (labelHost) {
        const text = labelHost.getAttribute('data-cursor') || 'VER';
        setCursorMode('label');
        setLabelText(text);
        return;
      }

      const interactiveHost = target.closest('a, button, [role="button"]');
      if (interactiveHost) {
        setCursorMode('interactive');
        setLabelText('');
        return;
      }

      setCursorMode('default');
      setLabelText('');
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled || prefersReduced) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] hidden lg:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        cursorMode === 'label'
          ? 'h-14 w-14 bg-[#7D6044] text-white shadow-md'
          : cursorMode === 'interactive'
            ? 'h-9 w-9 border border-[#7D6044]/55 bg-[#7D6044]/10'
            : 'h-3.5 w-3.5 bg-[#7D6044]/85'
      }`}
    >
      {cursorMode === 'label' && (
        <span className="font-display text-[10px] font-bold tracking-[0.12em] uppercase">
          {labelText}
        </span>
      )}
    </div>
  );
}
