'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function RouteProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // On route change, animate in then out
    setActive(true);
    setVisible(true);
    const t1 = setTimeout(() => setActive(false), 600);
    const t2 = setTimeout(() => setVisible(false), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '2px',
        width: active ? '90%' : '100%',
        background: 'linear-gradient(90deg, #4fc3f7, #7dd3fc)',
        zIndex: 9999,
        pointerEvents: 'none',
        transition: active
          ? 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
          : 'width 0.15s ease, opacity 0.3s ease 0.1s',
        opacity: active ? 1 : 0,
        boxShadow: '0 0 8px rgba(79,195,247,0.6)',
      }}
    />
  );
}
