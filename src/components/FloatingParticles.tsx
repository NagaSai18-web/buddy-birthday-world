const PARTICLES = [
  { id: 1, left: '6%', top: '12%', type: 'star', size: 16, delay: '0s' },
  { id: 2, left: '16%', top: '38%', type: 'heart', size: 14, delay: '0.8s' },
  { id: 3, left: '28%', top: '18%', type: 'glow', size: 10, delay: '1.5s' },
  { id: 4, left: '44%', top: '10%', type: 'heart', size: 15, delay: '0.4s' },
  { id: 5, left: '62%', top: '22%', type: 'star', size: 18, delay: '1.1s' },
  { id: 6, left: '78%', top: '14%', type: 'heart', size: 14, delay: '2.0s' },
  { id: 7, left: '89%', top: '34%', type: 'butterfly', size: 22, delay: '0.6s' },
  { id: 8, left: '11%', top: '68%', type: 'butterfly', size: 20, delay: '1.3s' },
  { id: 9, left: '24%', top: '82%', type: 'star', size: 14, delay: '2.2s' },
  { id: 10, left: '72%', top: '76%', type: 'glow', size: 12, delay: '0.9s' },
  { id: 11, left: '86%', top: '64%', type: 'heart', size: 16, delay: '1.8s' },
  { id: 12, left: '93%', top: '86%', type: 'star', size: 12, delay: '0.3s' },
];

export function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className={`absolute ${p.type === 'butterfly' ? 'animate-butterfly opacity-65' : 'animate-twinkle'}`}
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
          }}
        >
          {p.type === 'star' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.3 9.2L21.5 11.5L14.3 13.8L12 21L9.7 13.8L2.5 11.5L9.7 9.2L12 2Z"
                fill="#B69DDA"
                opacity="0.48"
              />
            </svg>
          )}
          {p.type === 'heart' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20.5C12 20.5 4 14.5 4 8.8C4 6 6.2 4 8.8 4C10.3 4 11.4 4.8 12 6C12.6 4.8 13.7 4 15.2 4C17.8 4 20 6 20 8.8C20 14.5 12 20.5 12 20.5Z"
                fill="#C8B6E2"
                opacity="0.45"
              />
            </svg>
          )}
          {p.type === 'glow' && (
            <span
              className="block rounded-full bg-[#B69DDA]/45 blur-[1px]"
              style={{ width: p.size, height: p.size }}
            />
          )}
          {p.type === 'butterfly' && (
            <svg width={p.size} height={p.size} viewBox="0 0 64 64" fill="none">
              <path d="M32 32 C18 14, 4 18, 10 34 C14 42, 26 38, 32 32 Z" fill="#C8B6E2" opacity="0.6" />
              <path d="M32 32 C46 14, 60 18, 54 34 C50 42, 38 38, 32 32 Z" fill="#C8B6E2" opacity="0.6" />
              <path d="M32 34 C20 38, 14 52, 24 52 C29 52, 31 42, 32 34 Z" fill="#F8EAF3" opacity="0.7" />
              <path d="M32 34 C44 38, 50 52, 40 52 C35 52, 33 42, 32 34 Z" fill="#F8EAF3" opacity="0.7" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
