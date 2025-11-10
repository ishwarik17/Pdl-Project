import React from 'react';

// Queen Scallop Shell SVG Component
export default function QueenScallopShell({ variant = 'default', size = 'medium', className = '' }) {
  const sizes = {
    small: { width: 32, height: 32, text: 'text-2xl', subtext: 'text-[8px]' },
    medium: { width: 56, height: 56, text: 'text-5xl', subtext: 'text-[11px]' },
    large: { width: 112, height: 112, text: 'text-8xl', subtext: 'text-sm' }
  };

  const variants = {
    default: { 
      fill: '#D4AF37',
      stroke: '#B8941F',
      text: 'text-accent', 
      subtext: 'text-accent/80',
    },
    white: { 
      fill: '#FFFFFF',
      stroke: '#F5F5F5',
      text: 'text-white', 
      subtext: 'text-white/90',
    },
    dark: { 
      fill: '#0E1E25',
      stroke: '#1A2E35',
      text: 'text-text', 
      subtext: 'text-text/70',
    }
  };

  const currentSize = sizes[size];
  const currentVariant = variants[variant];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative mb-4">
        <svg
          width={currentSize.width}
          height={currentSize.height}
          viewBox="0 0 100 100"
          className="drop-shadow-lg"
          style={{ filter: 'drop-shadow(0 2px 8px rgba(212, 175, 55, 0.3))' }}
        >
          {/* Queen Scallop Shell - Elegant curved design */}
          <path
            d="M50 10 C30 10, 15 25, 15 45 C15 60, 25 70, 35 75 C40 80, 45 85, 50 90 C55 85, 60 80, 65 75 C75 70, 85 60, 85 45 C85 25, 70 10, 50 10 Z"
            fill={currentVariant.fill}
            stroke={currentVariant.stroke}
            strokeWidth="1.5"
            opacity="0.95"
          />
          {/* Shell ridges - elegant curved lines */}
          <path
            d="M50 15 C35 15, 20 28, 20 45 C20 58, 28 66, 38 70"
            fill="none"
            stroke={currentVariant.stroke}
            strokeWidth="1"
            opacity="0.6"
          />
          <path
            d="M50 15 C65 15, 80 28, 80 45 C80 58, 72 66, 62 70"
            fill="none"
            stroke={currentVariant.stroke}
            strokeWidth="1"
            opacity="0.6"
          />
          <path
            d="M50 20 C38 20, 25 32, 25 45 C25 55, 32 62, 42 66"
            fill="none"
            stroke={currentVariant.stroke}
            strokeWidth="0.8"
            opacity="0.5"
          />
          <path
            d="M50 20 C62 20, 75 32, 75 45 C75 55, 68 62, 58 66"
            fill="none"
            stroke={currentVariant.stroke}
            strokeWidth="0.8"
            opacity="0.5"
          />
          {/* Central highlight */}
          <ellipse
            cx="50"
            cy="50"
            rx="8"
            ry="12"
            fill={currentVariant.stroke}
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="text-center">
        <h1 
          className={`${currentSize.text} font-semibold leading-none ${currentVariant.text}`}
          style={{
            fontFamily: "'Cinzel Decorative', 'Playfair Display', serif",
            fontWeight: 600,
            letterSpacing: '0.12em',
          }}
        >
          KAI
        </h1>
        
        <p 
          className={`${currentSize.subtext} uppercase font-light mt-2 ${currentVariant.subtext}`}
          style={{
            fontFamily: "'Cinzel', 'Cormorant Garamond', serif",
            letterSpacing: '0.4em',
            fontWeight: 300,
          }}
        >
          MALDIVES
        </p>
      </div>
    </div>
  );
}

// Logo Mark Only - Queen Scallop Shell
export function QueenScallopMark({ size = 'medium', variant = 'default', className = '' }) {
  const sizes = {
    small: { width: 24, height: 24 },
    medium: { width: 40, height: 40 },
    large: { width: 64, height: 64 }
  };

  const variants = {
    default: { fill: '#D4AF37', stroke: '#B8941F' },
    white: { fill: '#FFFFFF', stroke: '#F5F5F5' },
    dark: { fill: '#0E1E25', stroke: '#1A2E35' }
  };

  const currentSize = sizes[size];
  const currentVariant = variants[variant];

  return (
    <div className={`relative ${className}`}>
      <svg
        width={currentSize.width}
        height={currentSize.height}
        viewBox="0 0 100 100"
        style={{ filter: 'drop-shadow(0 2px 6px rgba(212, 175, 55, 0.2))' }}
      >
        <path
          d="M50 10 C30 10, 15 25, 15 45 C15 60, 25 70, 35 75 C40 80, 45 85, 50 90 C55 85, 60 80, 65 75 C75 70, 85 60, 85 45 C85 25, 70 10, 50 10 Z"
          fill={currentVariant.fill}
          stroke={currentVariant.stroke}
          strokeWidth="1.5"
          opacity="0.95"
        />
        <path
          d="M50 15 C35 15, 20 28, 20 45 C20 58, 28 66, 38 70 M50 15 C65 15, 80 28, 80 45 C80 58, 72 66, 62 70"
          fill="none"
          stroke={currentVariant.stroke}
          strokeWidth="1"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

// Horizontal Logo Layout
export function QueenScallopHorizontal({ size = 'medium', variant = 'default', className = '' }) {
  const sizes = {
    small: { 
      width: 28, 
      height: 28, 
      text: 'text-xl', 
      subtext: 'text-[7px]',
      gap: 'gap-2.5'
    },
    medium: { 
      width: 44, 
      height: 44, 
      text: 'text-3xl', 
      subtext: 'text-[10px]',
      gap: 'gap-3'
    }
  };

  const variants = {
    default: { 
      fill: '#D4AF37',
      stroke: '#B8941F',
      text: 'text-accent', 
      subtext: 'text-accent/70' 
    },
    white: { 
      fill: '#FFFFFF',
      stroke: '#F5F5F5',
      text: 'text-white', 
      subtext: 'text-white/80' 
    },
    dark: { 
      fill: '#0E1E25',
      stroke: '#1A2E35',
      text: 'text-text', 
      subtext: 'text-text/60' 
    }
  };

  const currentSize = sizes[size];
  const currentVariant = variants[variant];

  return (
    <div className={`flex items-center ${currentSize.gap} ${className}`}>
      <div className="relative">
        <svg
          width={currentSize.width}
          height={currentSize.height}
          viewBox="0 0 100 100"
          style={{ filter: 'drop-shadow(0 2px 6px rgba(212, 175, 55, 0.2))' }}
        >
          <path
            d="M50 10 C30 10, 15 25, 15 45 C15 60, 25 70, 35 75 C40 80, 45 85, 50 90 C55 85, 60 80, 65 75 C75 70, 85 60, 85 45 C85 25, 70 10, 50 10 Z"
            fill={currentVariant.fill}
            stroke={currentVariant.stroke}
            strokeWidth="1.5"
            opacity="0.95"
          />
          <path
            d="M50 15 C35 15, 20 28, 20 45 C20 58, 28 66, 38 70 M50 15 C65 15, 80 28, 80 45 C80 58, 72 66, 62 70"
            fill="none"
            stroke={currentVariant.stroke}
            strokeWidth="1"
            opacity="0.6"
          />
        </svg>
      </div>
      <div>
        <h2 
          className={`${currentSize.text} font-semibold leading-none ${currentVariant.text}`}
          style={{
            fontFamily: "'Cinzel Decorative', 'Playfair Display', serif",
            fontWeight: 600,
            letterSpacing: '0.12em',
          }}
        >
          KAI
        </h2>
        <p 
          className={`${currentSize.subtext} uppercase font-light mt-0.5 ${currentVariant.subtext}`}
          style={{
            fontFamily: "'Cinzel', serif",
            letterSpacing: '0.35em',
            fontWeight: 300,
          }}
        >
          MALDIVES
        </p>
      </div>
    </div>
  );
}


