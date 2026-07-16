import { useEffect, useRef, useState } from 'react';

interface CursorParticle {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [particles, setParticles] = useState<CursorParticle[]>([]);
  const particleId = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;
    let innerX = 0, innerY = 0;
    let lastParticleTime = 0;

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement;
      const isHover = !!target.closest('a, button, [data-cursor-hover], input, textarea');
      setHovering(isHover);

      // Spawn particles while moving
      const now = Date.now();
      if (now - lastParticleTime > 50 && Math.abs(e.movementX) + Math.abs(e.movementY) > 3) {
        lastParticleTime = now;
        const id = particleId.current++;
        setParticles((prev) => [...prev.slice(-12), { id, x: mouseX, y: mouseY }]);
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== id));
        }, 600);
      }
    }

    function onDown() {
      setClicking(true);
    }

    function onUp() {
      setClicking(false);
    }

    function animate() {
      outerX += (mouseX - outerX) * 0.15;
      outerY += (mouseY - outerY) * 0.15;
      innerX += (mouseX - innerX) * 0.5;
      innerY += (mouseY - innerY) * 0.5;

      if (outerRef.current) {
        outerRef.current.style.left = `${outerX}px`;
        outerRef.current.style.top = `${outerY}px`;
      }
      if (innerRef.current) {
        innerRef.current.style.left = `${innerX}px`;
        innerRef.current.style.top = `${innerY}px`;
      }
      requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    const raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={outerRef}
        className={`cursor-outer ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`}
      />
      <div ref={innerRef} className="cursor-inner" />
      {particles.map((p) => (
        <div
          key={p.id}
          className="cursor-particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            animation: 'fadeOut 0.6s ease-out forwards',
          }}
        />
      ))}
      <style>{`
        @keyframes fadeOut {
          0% { opacity: 0.8; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }
        }
      `}</style>
    </>
  );
}
