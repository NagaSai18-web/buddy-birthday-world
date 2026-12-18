import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export function StorybookImage({
  src,
  alt,
  className = '',
  fallback,
}: {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function PandaIllustration({
  className = 'w-28 h-28',
  holdingHeart = false,
  waving = false,
}: {
  className?: string;
  holdingHeart?: boolean;
  waving?: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ y: 0 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="Cute Panda Buddy"
    >
      {/* Shadow */}
      <ellipse cx="90" cy="162" rx="44" ry="8" fill="#C8B6E2" opacity="0.35" />
      {/* Ears */}
      <circle cx="48" cy="48" r="18" fill="#514267" />
      <circle cx="132" cy="48" r="18" fill="#514267" />
      <circle cx="49" cy="49" r="9" fill="#B69DDA" opacity="0.35" />
      <circle cx="131" cy="49" r="9" fill="#B69DDA" opacity="0.35" />
      {/* Body */}
      <ellipse cx="90" cy="126" rx="42" ry="34" fill="#FFFFFF" stroke="#514267" strokeWidth="3" />
      {/* Lavender collar / belly accent */}
      <path d="M62 110 C76 120, 104 120, 118 110" stroke="#C8B6E2" strokeWidth="8" strokeLinecap="round" />
      {/* Feet */}
      <ellipse cx="64" cy="153" rx="15" ry="10" fill="#514267" />
      <ellipse cx="116" cy="153" rx="15" ry="10" fill="#514267" />
      <circle cx="64" cy="153" r="5" fill="#F8EAF3" opacity="0.7" />
      <circle cx="116" cy="153" r="5" fill="#F8EAF3" opacity="0.7" />
      {/* Arms */}
      {waving ? (
        <motion.g
          animate={{ rotate: [-8, 16, -8] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '50px', originY: '115px' }}
        >
          <ellipse cx="42" cy="102" rx="12" ry="18" transform="rotate(-35 42 102)" fill="#514267" />
        </motion.g>
      ) : (
        <ellipse cx="49" cy="122" rx="12" ry="18" transform="rotate(22 49 122)" fill="#514267" />
      )}
      <ellipse cx="131" cy="122" rx="12" ry="18" transform="rotate(-22 131 122)" fill="#514267" />
      {/* Head */}
      <ellipse cx="90" cy="76" rx="48" ry="40" fill="#FFFFFF" stroke="#514267" strokeWidth="3" />
      {/* Eye patches */}
      <ellipse cx="68" cy="75" rx="13" ry="15" transform="rotate(-14 68 75)" fill="#514267" />
      <ellipse cx="112" cy="75" rx="13" ry="15" transform="rotate(14 112 75)" fill="#514267" />
      {/* Eyes */}
      <circle cx="70" cy="73" r="5" fill="#FFFFFF" />
      <circle cx="110" cy="73" r="5" fill="#FFFFFF" />
      <circle cx="71.5" cy="71.5" r="2" fill="#514267" />
      <circle cx="108.5" cy="71.5" r="2" fill="#514267" />
      {/* Sparkle in eyes */}
      <circle cx="68" cy="70" r="1.6" fill="#FFFFFF" />
      <circle cx="111.5" cy="70" r="1.6" fill="#FFFFFF" />
      {/* Cheeks */}
      <ellipse cx="53" cy="87" rx="8" ry="5" fill="#F8EAF3" />
      <ellipse cx="127" cy="87" rx="8" ry="5" fill="#F8EAF3" />
      <ellipse cx="53" cy="87" rx="6" ry="3.5" fill="#E9B8D8" opacity="0.65" />
      <ellipse cx="127" cy="87" rx="6" ry="3.5" fill="#E9B8D8" opacity="0.65" />
      {/* Nose & Smile */}
      <ellipse cx="90" cy="84" rx="6" ry="4" fill="#514267" />
      <path d="M82 91 Q90 98 98 91" stroke="#514267" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {/* Tiny bow on ear */}
      <circle cx="124" cy="42" r="4" fill="#B69DDA" />
      <path d="M116 38 L124 42 L118 48 Z" fill="#C8B6E2" />
      <path d="M132 38 L124 42 L130 48 Z" fill="#C8B6E2" />
      {/* Optional Heart */}
      {holdingHeart && (
        <motion.path
          d="M90 144 C90 144 68 130 68 117 C68 110 74 105 81 105 C85 105 88.5 107.5 90 111 C91.5 107.5 95 105 99 105 C106 105 112 110 112 117 C112 130 90 144 90 144 Z"
          fill="#B69DDA"
          stroke="#514267"
          strokeWidth="2.2"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ originX: '90px', originY: '124px' }}
        />
      )}
    </motion.svg>
  );
}

export function MonkeyIllustration({
  className = 'w-28 h-28',
}: {
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ y: 0 }}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="Cute Monkey Kothi"
    >
      {/* Shadow */}
      <ellipse cx="90" cy="162" rx="40" ry="8" fill="#C8B6E2" opacity="0.35" />
      {/* Curly Tail */}
      <path
        d="M124 134 C152 132, 162 104, 146 92 C136 84, 127 96, 136 104"
        stroke="#7C5C4B"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* Ears */}
      <circle cx="43" cy="76" r="16" fill="#7C5C4B" />
      <circle cx="43" cy="76" r="10" fill="#F5D9C6" />
      <circle cx="137" cy="76" r="16" fill="#7C5C4B" />
      <circle cx="137" cy="76" r="10" fill="#F5D9C6" />
      {/* Body */}
      <ellipse cx="90" cy="128" rx="34" ry="30" fill="#7C5C4B" />
      <ellipse cx="90" cy="130" rx="22" ry="20" fill="#F5D9C6" />
      {/* Lavender Heart on chest */}
      <path
        d="M90 137 C90 137 80 130 80 124 C80 120.5 83 118 86 118 C88 118 89.5 119 90 121 C90.5 119 92 118 94 118 C97 118 100 120.5 100 124 C100 130 90 137 90 137 Z"
        fill="#B69DDA"
      />
      {/* Arms & Feet */}
      <ellipse cx="55" cy="122" rx="10" ry="16" transform="rotate(24 55 122)" fill="#7C5C4B" />
      <ellipse cx="125" cy="122" rx="10" ry="16" transform="rotate(-24 125 122)" fill="#7C5C4B" />
      <ellipse cx="70" cy="154" rx="12" ry="8" fill="#634739" />
      <ellipse cx="110" cy="154" rx="12" ry="8" fill="#634739" />
      {/* Head */}
      <ellipse cx="90" cy="76" rx="42" ry="36" fill="#7C5C4B" />
      {/* Hair tuft */}
      <path d="M84 41 Q90 29 96 41 Q102 32 100 44" stroke="#7C5C4B" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Face mask */}
      <ellipse cx="75" cy="72" rx="17" ry="17" fill="#F5D9C6" />
      <ellipse cx="105" cy="72" rx="17" ry="17" fill="#F5D9C6" />
      <ellipse cx="90" cy="88" rx="28" ry="19" fill="#F5D9C6" />
      {/* Eyes */}
      <circle cx="75" cy="71" r="6" fill="#514267" />
      <circle cx="105" cy="71" r="6" fill="#514267" />
      <circle cx="73" cy="69" r="2" fill="#FFFFFF" />
      <circle cx="103" cy="69" r="2" fill="#FFFFFF" />
      {/* Cheeks */}
      <ellipse cx="62" cy="83" rx="7" ry="4" fill="#E9B8D8" opacity="0.65" />
      <ellipse cx="118" cy="83" rx="7" ry="4" fill="#E9B8D8" opacity="0.65" />
      {/* Nose & Big Smile */}
      <circle cx="86" cy="81" r="2" fill="#634739" />
      <circle cx="94" cy="81" r="2" fill="#634739" />
      <path d="M77 90 Q90 101 103 90" stroke="#634739" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </motion.svg>
  );
}

export function PandaAndMonkeyDuo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-end justify-center gap-1 sm:gap-3 ${className}`}>
      <PandaIllustration className="w-24 h-24 sm:w-32 sm:h-32" waving />
      <motion.div
        animate={{ y: [0, -6, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="mb-12 text-2xl select-none"
        aria-hidden="true"
      >
        💜
      </motion.div>
      <MonkeyIllustration className="w-24 h-24 sm:w-32 sm:h-32" />
    </div>
  );
}

export function GiftBoxIllustration({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto flex items-center justify-center select-none">
      {/* Glow behind box */}
      <motion.div
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#C8B6E2]/55 via-[#F8EAF3]/65 to-[#B69DDA]/45 blur-2xl"
        animate={{ scale: isOpen ? [1, 1.35, 1.2] : [0.95, 1.08, 0.95] }}
        transition={{ duration: 2.8, repeat: isOpen ? 0 : Infinity, ease: 'easeInOut' }}
      />
      <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 overflow-visible" aria-hidden="true">
        {/* Lid */}
        <motion.g
          animate={
            isOpen
              ? { y: -44, x: 16, rotate: 18, opacity: 0 }
              : { y: [0, -4, 0], rotate: [0, -1, 1, 0] }
          }
          transition={isOpen ? { duration: 0.65, ease: 'easeOut' } : { duration: 3, repeat: Infinity }}
          style={{ originX: '100px', originY: '75px' }}
        >
          <rect x="34" y="60" width="132" height="28" rx="10" fill="#B69DDA" stroke="#514267" strokeWidth="3" />
          <rect x="88" y="60" width="24" height="28" fill="#FFFFFF" stroke="#514267" strokeWidth="2.5" />
          {/* Bow */}
          <path d="M100 60 C78 36, 56 48, 72 60 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="2.5" />
          <path d="M100 60 C122 36, 144 48, 128 60 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="2.5" />
          <circle cx="100" cy="58" r="8" fill="#FFFFFF" stroke="#514267" strokeWidth="2.5" />
        </motion.g>

        {/* Box Base */}
        <rect x="42" y="88" width="116" height="84" rx="14" fill="#E9E1F5" stroke="#514267" strokeWidth="3" />
        <rect x="42" y="88" width="116" height="16" fill="#C8B6E2" opacity="0.7" />
        {/* Vertical Ribbon */}
        <rect x="88" y="88" width="24" height="84" fill="#FFFFFF" stroke="#514267" strokeWidth="2.5" />
        {/* Cute Sparkle */}
        <path d="M26 52 L29 59 L36 62 L29 65 L26 72 L23 65 L16 62 L23 59 Z" fill="#B69DDA" />
        <path d="M174 44 L176 49 L181 51 L176 53 L174 58 L172 53 L167 51 L172 49 Z" fill="#B69DDA" />
      </svg>
    </div>
  );
}

export function BirthdayCakeIllustration({ candlesLit }: { candlesLit: boolean }) {
  const candleXs = [86, 108, 130, 152, 174];

  return (
    <svg
      viewBox="0 0 260 245"
      className="w-60 h-56 sm:w-72 sm:h-68 mx-auto drop-shadow-[0_14px_24px_rgba(81,66,103,0.16)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Three-layer lavender and white birthday cake with candles"
    >
      {/* Plate */}
      <ellipse cx="130" cy="222" rx="108" ry="14" fill="#FFFFFF" stroke="#C8B6E2" strokeWidth="3" />
      <ellipse cx="130" cy="218" rx="92" ry="9" fill="#E9E1F5" />

      {/* Bottom Layer */}
      <rect x="44" y="164" width="172" height="52" rx="14" fill="#C8B6E2" stroke="#514267" strokeWidth="2.5" />
      <path
        d="M44 176 Q61 190 78 176 Q95 190 112 176 Q130 190 148 176 Q165 190 182 176 Q199 190 216 176 L216 164 L44 164 Z"
        fill="#FFFFFF"
      />
      <circle cx="72" cy="198" r="3.5" fill="#F8EAF3" />
      <circle cx="104" cy="202" r="3.5" fill="#FFFFFF" />
      <circle cx="136" cy="197" r="3.5" fill="#F8EAF3" />
      <circle cx="168" cy="202" r="3.5" fill="#FFFFFF" />
      <circle cx="195" cy="196" r="3.5" fill="#F8EAF3" />

      {/* Middle Layer */}
      <rect x="64" y="118" width="132" height="46" rx="12" fill="#FFFFFF" stroke="#514267" strokeWidth="2.5" />
      <path
        d="M64 130 Q80 143 97 130 Q113 143 130 130 Q146 143 163 130 Q179 143 196 130 L196 118 L64 118 Z"
        fill="#E9E1F5"
      />
      <circle cx="88" cy="149" r="3" fill="#B69DDA" />
      <circle cx="116" cy="152" r="3" fill="#C8B6E2" />
      <circle cx="144" cy="148" r="3" fill="#B69DDA" />
      <circle cx="172" cy="152" r="3" fill="#C8B6E2" />

      {/* Top Layer */}
      <rect x="84" y="78" width="92" height="40" rx="11" fill="#B69DDA" stroke="#514267" strokeWidth="2.5" />
      <path
        d="M84 90 Q99 102 115 90 Q130 102 145 90 Q160 102 176 90 L176 78 L84 78 Z"
        fill="#FFFFFF"
      />
      <path
        d="M130 108 C130 108 122 102 122 97 C122 94.5 124 92.5 126.5 92.5 C128 92.5 129.4 93.4 130 94.8 C130.6 93.4 132 92.5 133.5 92.5 C136 92.5 138 94.5 138 97 C138 102 130 108 130 108 Z"
        fill="#F8EAF3"
      />

      {/* Candles */}
      {candleXs.map((x, idx) => (
        <g key={x}>
          <rect
            x={x - 4}
            y="48"
            width="8"
            height="30"
            rx="3"
            fill={idx % 2 === 0 ? '#FFFFFF' : '#F8EAF3'}
            stroke="#514267"
            strokeWidth="2"
          />
          <line x1={x} y1="48" x2={x} y2="42" stroke="#514267" strokeWidth="2" strokeLinecap="round" />

          {candlesLit ? (
            <g className="animate-flame" style={{ animationDelay: `${idx * 0.12}s` }}>
              <circle cx={x} cy="33" r="10" fill="#FDE68A" opacity="0.35" />
              <path
                d={`M${x} 21 C${x + 6} 29, ${x + 6} 39, ${x} 41 C${x - 6} 39, ${x - 6} 29, ${x} 21 Z`}
                fill="#F59E0B"
              />
              <path
                d={`M${x} 27 C${x + 3} 32, ${x + 3} 38, ${x} 39 C${x - 3} 38, ${x - 3} 32, ${x} 27 Z`}
                fill="#FEF3C7"
              />
            </g>
          ) : (
            <motion.path
              d={`M${x} 39 Q${x + 4} 31 ${x - 2} 24 Q${x - 6} 18 ${x + 1} 12`}
              stroke="#B69DDA"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ opacity: 0.9, y: 4 }}
              animate={{ opacity: [0.8, 0.25, 0], y: -10 }}
              transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.2 }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function ButterflyIllustration({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`animate-butterfly ${className}`} fill="none" aria-hidden="true">
      <path d="M32 32 C18 14, 4 18, 10 34 C14 42, 26 38, 32 32 Z" fill="#C8B6E2" stroke="#514267" strokeWidth="1.8" />
      <path d="M32 32 C46 14, 60 18, 54 34 C50 42, 38 38, 32 32 Z" fill="#C8B6E2" stroke="#514267" strokeWidth="1.8" />
      <path d="M32 34 C20 38, 14 52, 24 52 C29 52, 31 42, 32 34 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="1.8" />
      <path d="M32 34 C44 38, 50 52, 40 52 C35 52, 33 42, 32 34 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="1.8" />
      <rect x="30.5" y="22" width="3" height="22" rx="1.5" fill="#514267" />
      <path d="M31 23 Q26 15 23 16" stroke="#514267" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M33 23 Q38 15 41 16" stroke="#514267" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TeddyBearIllustration({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-label="Cute lavender teddy bear">
      <circle cx="34" cy="34" r="13" fill="#C8B6E2" stroke="#514267" strokeWidth="2.4" />
      <circle cx="86" cy="34" r="13" fill="#C8B6E2" stroke="#514267" strokeWidth="2.4" />
      <circle cx="34" cy="34" r="7" fill="#F8EAF3" />
      <circle cx="86" cy="34" r="7" fill="#F8EAF3" />
      <ellipse cx="60" cy="84" rx="28" ry="25" fill="#E9E1F5" stroke="#514267" strokeWidth="2.4" />
      <ellipse cx="60" cy="86" rx="16" ry="15" fill="#FFFFFF" />
      <circle cx="60" cy="50" r="28" fill="#E9E1F5" stroke="#514267" strokeWidth="2.4" />
      <ellipse cx="60" cy="56" rx="13" ry="10" fill="#FFFFFF" />
      <circle cx="48" cy="46" r="3.5" fill="#514267" />
      <circle cx="72" cy="46" r="3.5" fill="#514267" />
      <ellipse cx="40" cy="54" rx="4.5" ry="2.5" fill="#F8EAF3" />
      <ellipse cx="80" cy="54" rx="4.5" ry="2.5" fill="#F8EAF3" />
      <ellipse cx="60" cy="53" rx="4" ry="3" fill="#514267" />
      <path d="M55 59 Q60 63 65 59" stroke="#514267" strokeWidth="2" strokeLinecap="round" />
      {/* Tiny bow */}
      <path d="M60 72 L50 67 L52 77 Z" fill="#B69DDA" stroke="#514267" strokeWidth="1.6" />
      <path d="M60 72 L70 67 L68 77 Z" fill="#B69DDA" stroke="#514267" strokeWidth="1.6" />
      <circle cx="60" cy="72" r="3" fill="#FFFFFF" stroke="#514267" strokeWidth="1.6" />
    </svg>
  );
}

export function FloralCornerSprig({
  className = 'w-16 h-16',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 68 Q26 42 58 18" stroke="#B69DDA" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="32" cy="46" rx="9" ry="4.5" transform="rotate(-35 32 46)" fill="#E9E1F5" stroke="#B69DDA" strokeWidth="1.5" />
      <ellipse cx="46" cy="30" rx="8" ry="4" transform="rotate(20 46 30)" fill="#E9E1F5" stroke="#B69DDA" strokeWidth="1.5" />
      {/* Little blossom */}
      <circle cx="58" cy="18" r="5" fill="#F8EAF3" stroke="#B69DDA" strokeWidth="1.4" />
      <circle cx="64" cy="23" r="5" fill="#F8EAF3" stroke="#B69DDA" strokeWidth="1.4" />
      <circle cx="53" cy="24" r="5" fill="#F8EAF3" stroke="#B69DDA" strokeWidth="1.4" />
      <circle cx="58" cy="22" r="3.5" fill="#B69DDA" />
      {/* Secondary tiny bud */}
      <circle cx="22" cy="56" r="4" fill="#C8B6E2" />
    </svg>
  );
}

export function PartyBuntingGarland({ className = 'w-full h-11' }: { className?: string }) {
  const flags = [
    { x: 10, color: '#C8B6E2' },
    { x: 52, color: '#F8EAF3' },
    { x: 94, color: '#B69DDA' },
    { x: 136, color: '#FFFFFF' },
    { x: 178, color: '#C8B6E2' },
    { x: 220, color: '#F8EAF3' },
    { x: 262, color: '#B69DDA' },
    { x: 304, color: '#FFFFFF' },
    { x: 346, color: '#C8B6E2' },
  ];

  return (
    <svg viewBox="0 0 396 48" className={className} fill="none" aria-hidden="true">
      <path d="M4 6 Q198 22 392 6" stroke="#8E78AF" strokeWidth="2.2" fill="none" />
      {flags.map((flag, i) => {
        const yOffset = Math.sin(((i + 0.5) / flags.length) * Math.PI) * 7;
        return (
          <path
            key={flag.x}
            d={`M${flag.x} ${8 + yOffset} L${flag.x + 34} ${8 + yOffset} L${flag.x + 17} ${36 + yOffset} Z`}
            fill={flag.color}
            stroke="#514267"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

export function CrescentMoonAndClouds({ className = 'w-36 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 110" className={className} fill="none" aria-hidden="true">
      <circle cx="90" cy="44" r="32" fill="#E9E1F5" opacity="0.22" />
      <path
        d="M96 18 C79 20, 68 35, 72 52 C75 66, 89 75, 104 72 C92 78, 76 74, 67 63 C57 50, 60 31, 74 22 C81 17, 89 16, 96 18 Z"
        fill="#FEF3C7"
        stroke="#E9E1F5"
        strokeWidth="1.6"
      />
      {/* Left Cloud */}
      <path
        d="M20 84 C12 84, 8 75, 14 70 C14 61, 27 57, 35 63 C41 59, 52 63, 52 72 C58 74, 57 84, 49 84 Z"
        fill="#FFFFFF"
        opacity="0.28"
      />
      {/* Right Cloud */}
      <path
        d="M114 88 C105 88, 101 79, 108 74 C109 64, 124 60, 133 66 C140 61, 152 66, 152 76 C159 78, 157 88, 148 88 Z"
        fill="#E9E1F5"
        opacity="0.34"
      />
      <path d="M132 22 L134 27 L139 29 L134 31 L132 36 L130 31 L125 29 L130 27 Z" fill="#FEF3C7" />
      <path d="M40 28 L41.5 32 L45.5 33.5 L41.5 35 L40 39 L38.5 35 L34.5 33.5 L38.5 32 Z" fill="#E9E1F5" />
    </svg>
  );
}

/* Cute mini vector emblems embedded directly onto each of the 6 balloons */
export function BalloonCuteArtwork({ index }: { index: number }) {
  switch (index) {
    case 1: // Cute Panda face
      return (
        <g transform="translate(34, 24)">
          <circle cx="5" cy="5" r="4" fill="#514267" />
          <circle cx="23" cy="5" r="4" fill="#514267" />
          <ellipse cx="14" cy="14" rx="11" ry="9" fill="#FFFFFF" stroke="#514267" strokeWidth="1.6" />
          <circle cx="9.5" cy="13" r="3" fill="#514267" />
          <circle cx="18.5" cy="13" r="3" fill="#514267" />
          <circle cx="9.5" cy="12.5" r="1" fill="#FFFFFF" />
          <circle cx="18.5" cy="12.5" r="1" fill="#FFFFFF" />
          <ellipse cx="14" cy="16.5" rx="2" ry="1.3" fill="#514267" />
          <path d="M11.5 18.5 Q14 21 16.5 18.5" stroke="#514267" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      );
    case 2: // Sparkly Heart & Giggle Stars
      return (
        <g transform="translate(34, 22)">
          <path
            d="M14 24 C14 24 4 17 4 10.5 C4 6.8 7 4.5 10 4.5 C12 4.5 13.3 5.6 14 7 C14.7 5.6 16 4.5 18 4.5 C21 4.5 24 6.8 24 10.5 C24 17 14 24 14 24 Z"
            fill="#F8EAF3"
            stroke="#514267"
            strokeWidth="1.7"
          />
          <path d="M23 3 L24 6 L27 7 L24 8 L23 11 L22 8 L19 7 L22 6 Z" fill="#B69DDA" />
        </g>
      );
    case 3: // Playful Monkey Kothi
      return (
        <g transform="translate(34, 24)">
          <circle cx="4" cy="13" r="4" fill="#7C5C4B" />
          <circle cx="24" cy="13" r="4" fill="#7C5C4B" />
          <circle cx="14" cy="13" r="10" fill="#7C5C4B" />
          <ellipse cx="14" cy="16" rx="7.5" ry="5.5" fill="#F5D9C6" />
          <circle cx="10.5" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="17.5" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="10.5" cy="12" r="1.2" fill="#514267" />
          <circle cx="17.5" cy="12" r="1.2" fill="#514267" />
          <path d="M11 17.5 Q14 20 17 17.5" stroke="#634739" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      );
    case 4: // Secret Lavender Envelope
      return (
        <g transform="translate(33, 21)">
          <rect x="2" y="4" width="26" height="18" rx="4" fill="#FFFFFF" stroke="#514267" strokeWidth="1.7" />
          <path d="M3 6 L15 15 L27 6" stroke="#514267" strokeWidth="1.6" fill="none" />
          <circle cx="15" cy="14" r="3" fill="#B69DDA" />
        </g>
      );
    case 5: // Mini Birthday Cake
      return (
        <g transform="translate(33, 24)">
          <rect x="4" y="13" width="22" height="13" rx="3" fill="#FFFFFF" stroke="#514267" strokeWidth="1.6" />
          <path d="M4 17 Q9 21 15 17 Q21 21 26 17" stroke="#B69DDA" strokeWidth="2.4" fill="none" />
          <rect x="13.5" y="6" width="3" height="7" fill="#F8EAF3" stroke="#514267" strokeWidth="1.2" />
          <path d="M15 1 C17 3, 17 5.5, 15 6 C13 5.5, 13 3, 15 1 Z" fill="#F59E0B" />
        </g>
      );
    case 6: // Panda & Kothi Heart Spark
    default:
      return (
        <g transform="translate(33, 20)">
          <circle cx="8" cy="12" r="6" fill="#FFFFFF" stroke="#514267" strokeWidth="1.5" />
          <circle cx="22" cy="12" r="6" fill="#7C5C4B" stroke="#514267" strokeWidth="1.5" />
          <path
            d="M15 24 C15 24 9 19.5 9 15.5 C9 13.5 10.7 12 12.6 12 C13.7 12 14.5 12.7 15 13.5 C15.5 12.7 16.3 12 17.4 12 C19.3 12 21 13.5 21 15.5 C21 19.5 15 24 15 24 Z"
            fill="#B69DDA"
            stroke="#514267"
            strokeWidth="1.3"
          />
        </g>
      );
  }
}

export function FlipCardArtwork({ id }: { id: number }) {
  switch (id) {
    case 1:
      return <PandaIllustration className="w-20 h-20" waving />;
    case 2:
      return <CrescentMoonAndClouds className="w-24 h-16" />;
    case 3:
      return <TeddyBearIllustration className="w-20 h-20" />;
    case 4:
      return <MonkeyIllustration className="w-20 h-20" />;
    case 5:
      return <ButterflyIllustration className="w-16 h-16" />;
    case 6:
    default:
      return <PandaAndMonkeyDuo className="scale-75 -my-4" />;
  }
}

export function CouponGiftArtwork({ id }: { id: number }) {
  switch (id) {
    case 1: // Ice cream / dessert cone
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M22 30 L42 30 L32 56 Z" fill="#F5D9C6" stroke="#514267" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="27" cy="24" r="9" fill="#E9E1F5" stroke="#514267" strokeWidth="2" />
          <circle cx="37" cy="24" r="9" fill="#F8EAF3" stroke="#514267" strokeWidth="2" />
          <circle cx="32" cy="17" r="9" fill="#C8B6E2" stroke="#514267" strokeWidth="2" />
          <circle cx="32" cy="8" r="3" fill="#B69DDA" />
        </svg>
      );
    case 2: // Moon & stars road trip
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#E9E1F5" stroke="#B69DDA" strokeWidth="2" />
          <path
            d="M36 17 C27 19, 22 28, 25 37 C27 44, 35 48, 43 45 C36 49, 27 46, 22 39 C17 31, 19 21, 27 16 C30 14, 33 15, 36 17 Z"
            fill="#514267"
          />
          <path d="M44 19 L45.5 23 L49.5 24.5 L45.5 26 L44 30 L42.5 26 L38.5 24.5 L42.5 23 Z" fill="#B69DDA" />
        </svg>
      );
    case 3: // Movie popcorn
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M18 26 L46 26 L42 54 L22 54 Z" fill="#FFFFFF" stroke="#514267" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="27" y1="26" x2="28" y2="54" stroke="#C8B6E2" strokeWidth="3.5" />
          <line x1="37" y1="26" x2="36" y2="54" stroke="#C8B6E2" strokeWidth="3.5" />
          <circle cx="24" cy="21" r="6" fill="#F8EAF3" stroke="#514267" strokeWidth="2" />
          <circle cx="32" cy="17" r="6.5" fill="#E9E1F5" stroke="#514267" strokeWidth="2" />
          <circle cx="40" cy="21" r="6" fill="#FFFFFF" stroke="#514267" strokeWidth="2" />
        </svg>
      );
    case 4: // Monkey shield pass
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <path
            d="M32 10 L50 18 V33 C50 44, 41 51, 32 55 C23 51, 14 44, 14 33 V18 Z"
            fill="#E9E1F5"
            stroke="#514267"
            strokeWidth="2.2"
          />
          <path
            d="M32 42 C32 42 23 36 23 29 C23 25.5 26 23 29 23 C30.6 23 31.5 24 32 25.5 C32.5 24 33.4 23 35 23 C38 23 41 25.5 41 29 C41 36 32 42 32 42 Z"
            fill="#B69DDA"
            stroke="#514267"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 5: // Boba / coffee cup
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M20 22 H44 L40 52 H24 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="17" y="18" width="30" height="6" rx="3" fill="#C8B6E2" stroke="#514267" strokeWidth="2" />
          <path d="M35 8 L32 22" stroke="#514267" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="28" cy="45" r="2.3" fill="#514267" />
          <circle cx="34" cy="46" r="2.3" fill="#514267" />
          <circle cx="31" cy="40" r="2.3" fill="#514267" />
        </svg>
      );
    case 6: // Gift ribbon box
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="14" y="25" width="36" height="27" rx="5" fill="#E9E1F5" stroke="#514267" strokeWidth="2.2" />
          <rect x="11" y="19" width="42" height="9" rx="4" fill="#B69DDA" stroke="#514267" strokeWidth="2.2" />
          <rect x="28" y="19" width="8" height="33" fill="#FFFFFF" stroke="#514267" strokeWidth="1.8" />
          <path d="M32 19 C24 10, 17 15, 24 19 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="1.8" />
          <path d="M32 19 C40 10, 47 15, 40 19 Z" fill="#F8EAF3" stroke="#514267" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function Realistic3DBirthdayCake({ candlesLit }: { candlesLit: boolean }) {
  const candleXs = [104, 130, 156, 182, 208];

  return (
    <svg
      viewBox="0 0 312 288"
      className="w-60 h-56 sm:w-72 sm:h-64 mx-auto drop-shadow-[0_20px_28px_rgba(81,66,103,0.22)] select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="3D lavender and white birthday cake with panda topper and glowing candles"
    >
      <defs>
        <linearGradient id="cakeTierBottom3D" x1="42" y1="0" x2="270" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A98ED1" />
          <stop offset="28%" stopColor="#D6C7EC" />
          <stop offset="56%" stopColor="#EFE8FA" />
          <stop offset="85%" stopColor="#C8B6E2" />
          <stop offset="100%" stopColor="#9D82C6" />
        </linearGradient>
        <linearGradient id="cakeTierMid3D" x1="68" y1="0" x2="244" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6DDF5" />
          <stop offset="32%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F8EAF3" />
          <stop offset="100%" stopColor="#D3C2EB" />
        </linearGradient>
        <linearGradient id="cakeTierTop3D" x1="94" y1="0" x2="218" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9E82C7" />
          <stop offset="34%" stopColor="#C8B6E2" />
          <stop offset="68%" stopColor="#E9E1F5" />
          <stop offset="100%" stopColor="#8E72B8" />
        </linearGradient>
        <linearGradient id="standGrad3D" x1="34" y1="0" x2="278" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D9CCE9" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C8B6E2" />
        </linearGradient>
        <radialGradient id="flameGlow3D" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft table shadow under pedestal */}
      <ellipse cx="156" cy="272" rx="92" ry="11" fill="#514267" opacity="0.16" />

      {/* 3D Porcelain Pedestal Stand */}
      <path d="M126 244 L186 244 L174 268 L138 268 Z" fill="url(#standGrad3D)" stroke="#8E78AF" strokeWidth="2" />
      <ellipse cx="156" cy="268" rx="46" ry="8" fill="#FFFFFF" stroke="#8E78AF" strokeWidth="2" />
      <ellipse cx="156" cy="242" rx="122" ry="17" fill="#C8B6E2" stroke="#8E78AF" strokeWidth="2" />
      <ellipse cx="156" cy="236" rx="122" ry="16" fill="url(#standGrad3D)" stroke="#A792C7" strokeWidth="2" />

      {/* Bottom 3D Tier */}
      <path
        d="M46 184 L46 226 A110 15 0 0 0 266 226 L266 184 Z"
        fill="url(#cakeTierBottom3D)"
        stroke="#514267"
        strokeWidth="2.4"
      />
      <ellipse cx="156" cy="184" rx="110" ry="15" fill="#EFE8FA" stroke="#514267" strokeWidth="2.2" />
      {/* White Glossy Cream Drips */}
      <path
        d="M46 184 Q60 205 74 190 Q88 210 104 194 Q122 212 140 195 Q156 214 174 195 Q192 212 208 194 Q224 208 238 190 Q252 203 266 184 A110 15 0 0 1 46 184 Z"
        fill="#FFFFFF"
        opacity="0.96"
      />
      {/* Rosette Piped Pearls along base */}
      {[60, 82, 104, 128, 156, 184, 208, 230, 252].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={229 + Math.sin(((i + 0.5) / 9) * Math.PI) * 6}
          r="5"
          fill="#FFFFFF"
          stroke="#B69DDA"
          strokeWidth="1.4"
        />
      ))}

      {/* Middle 3D Tier */}
      <path
        d="M72 134 L72 178 A84 12 0 0 0 240 178 L240 134 Z"
        fill="url(#cakeTierMid3D)"
        stroke="#514267"
        strokeWidth="2.4"
      />
      <ellipse cx="156" cy="134" rx="84" ry="12" fill="#FFFFFF" stroke="#514267" strokeWidth="2.2" />
      {/* Lavender Cream Drip */}
      <path
        d="M72 134 Q88 153 105 140 Q122 156 139 142 Q156 158 173 142 Q190 156 207 140 Q224 152 240 134 A84 12 0 0 1 72 134 Z"
        fill="#E9E1F5"
      />
      {/* Heart Banner Plaque on Cake Front */}
      <rect x="98" y="152" width="116" height="22" rx="11" fill="#514267" stroke="#C8B6E2" strokeWidth="1.5" />
      <text
        x="156"
        y="166.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Happiest Birthday, Buddy!
      </text>

      {/* Top 3D Tier */}
      <path
        d="M96 90 L96 128 A60 10 0 0 0 216 128 L216 90 Z"
        fill="url(#cakeTierTop3D)"
        stroke="#514267"
        strokeWidth="2.3"
      />
      <ellipse cx="156" cy="90" rx="60" ry="10" fill="#F8EAF3" stroke="#514267" strokeWidth="2.2" />
      {/* White Top Frosting Drip */}
      <path
        d="M96 90 Q110 106 126 95 Q141 108 156 96 Q171 108 186 95 Q202 105 216 90 A60 10 0 0 1 96 90 Z"
        fill="#FFFFFF"
      />

      {/* Sugar Sprinkles */}
      <circle cx="116" cy="114" r="2.3" fill="#F8EAF3" />
      <circle cx="140" cy="118" r="2.3" fill="#FFFFFF" />
      <circle cx="174" cy="117" r="2.3" fill="#F8EAF3" />
      <circle cx="196" cy="113" r="2.3" fill="#FFFFFF" />

      {/* Mini 3D Panda Cake Topper on Top Tier */}
      <g transform="translate(136, 56)">
        <circle cx="7" cy="9" r="5" fill="#514267" />
        <circle cx="33" cy="9" r="5" fill="#514267" />
        <ellipse cx="20" cy="24" rx="13" ry="10" fill="#FFFFFF" stroke="#514267" strokeWidth="1.8" />
        <ellipse cx="20" cy="15" rx="14" ry="11.5" fill="#FFFFFF" stroke="#514267" strokeWidth="1.8" />
        <circle cx="14" cy="14" r="3.4" fill="#514267" />
        <circle cx="26" cy="14" r="3.4" fill="#514267" />
        <circle cx="14.5" cy="13.2" r="1.1" fill="#FFFFFF" />
        <circle cx="25.5" cy="13.2" r="1.1" fill="#FFFFFF" />
        <ellipse cx="20" cy="18" rx="2" ry="1.3" fill="#514267" />
        <path d="M17 20.5 Q20 22.8 23 20.5" stroke="#514267" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <ellipse cx="10.5" cy="18" rx="2.6" ry="1.5" fill="#F4B6D2" />
        <ellipse cx="29.5" cy="18" rx="2.6" ry="1.5" fill="#F4B6D2" />
        {/* Mini lavender heart held by panda topper */}
        <path
          d="M20 31 C20 31 15 27.8 15 25 C15 23.3 16.4 22 18 22 C19 22 19.6 22.6 20 23.4 C20.4 22.6 21 22 22 22 C23.6 22 25 23.3 25 25 C25 27.8 20 31 20 31 Z"
          fill="#B69DDA"
          stroke="#514267"
          strokeWidth="1.2"
        />
      </g>

      {/* 5 Glowing Candles Positioned Around Top Rim */}
      {candleXs.map((x, idx) => {
        const yBase = idx === 2 ? 84 : idx === 1 || idx === 3 ? 86 : 89;
        return (
          <g key={x}>
            <rect
              x={x - 3.6}
              y={yBase - 26}
              width="7.2"
              height="26"
              rx="3"
              fill={idx % 2 === 0 ? '#FFFFFF' : '#F8EAF3'}
              stroke="#514267"
              strokeWidth="1.8"
            />
            <line
              x1={x - 2.5}
              y1={yBase - 19}
              x2={x + 2.5}
              y2={yBase - 14}
              stroke="#B69DDA"
              strokeWidth="1.8"
            />
            <line
              x1={x - 2.5}
              y1={yBase - 11}
              x2={x + 2.5}
              y2={yBase - 6}
              stroke="#B69DDA"
              strokeWidth="1.8"
            />
            <line
              x1={x}
              y1={yBase - 26}
              x2={x}
              y2={yBase - 31}
              stroke="#514267"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {candlesLit ? (
              <g className="animate-flame" style={{ animationDelay: `${idx * 0.14}s` }}>
                <circle cx={x} cy={yBase - 40} r="14" fill="url(#flameGlow3D)" />
                <path
                  d={`M${x} ${yBase - 52} C${x + 6} ${yBase - 44}, ${x + 5.5} ${yBase - 33}, ${x} ${yBase - 31} C${x - 5.5} ${yBase - 33}, ${x - 6} ${yBase - 44}, ${x} ${yBase - 52} Z`}
                  fill="#F59E0B"
                />
                <path
                  d={`M${x} ${yBase - 46} C${x + 3} ${yBase - 41}, ${x + 2.8} ${yBase - 34}, ${x} ${yBase - 32.5} C${x - 2.8} ${yBase - 34}, ${x - 3} ${yBase - 41}, ${x} ${yBase - 46} Z`}
                  fill="#FEF9C3"
                />
              </g>
            ) : (
              <motion.path
                d={`M${x} ${yBase - 32} Q${x + 5} ${yBase - 41} ${x - 2} ${yBase - 49} Q${x - 6} ${yBase - 56} ${x + 2} ${yBase - 63}`}
                stroke="#B69DDA"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ opacity: 0.9, y: 4 }}
                animate={{ opacity: [0.85, 0.25, 0], y: -12 }}
                transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.18 }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
