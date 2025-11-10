import React from 'react';
import { Shell } from 'lucide-react';

// Main Logo Component - Calico Scallop Shell + KAI
export default function Logo({ variant = 'default', size = 'medium', className = '' }) {
  const sizes = {
    small: { icon: 'w-8 h-8', text: 'text-2xl', subtext: 'text-[8px]' },
    medium: { icon: 'w-14 h-14', text: 'text-5xl', subtext: 'text-[11px]' },
    large: { icon: 'w-28 h-28', text: 'text-8xl', subtext: 'text-sm' }
  };

  const variants = {
    default: { 
      icon: 'text-accent',
      text: 'text-accent', 
      subtext: 'text-accent/80',
      glow: 'rgba(212, 175, 55, 0.15)'
    },
    white: { 
      icon: 'text-white',
      text: 'text-white', 
      subtext: 'text-white/90',
      glow: 'rgba(255, 255, 255, 0.1)'
    },
    dark: { 
      icon: 'text-text',
      text: 'text-text', 
      subtext: 'text-text/70',
      glow: 'rgba(14, 30, 37, 0.1)'
    }
  };

  const currentSize = sizes[size];
  const currentVariant = variants[variant];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Calico Scallop Shell - Static, Refined, Luxurious */}
      <div className="relative mb-4">
        <Shell 
          className={`${currentSize.icon} ${currentVariant.icon}`}
          strokeWidth={0.7}
          style={{
            filter: 'drop-shadow(0 2px 8px rgba(212, 175, 55, 0.2))',
          }}
        />
      </div>

      {/* KAI Brand Name - Foglighten Style */}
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
        
        {/* Maldives Subtext - Elegant & Refined */}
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

// Logo Mark Only - Scallop Shell (for favicons, small spaces)
export function LogoMark({ size = 'medium', variant = 'default', className = '' }) {
  const sizes = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  const variants = {
    default: 'text-accent',
    white: 'text-white',
    dark: 'text-text'
  };

  return (
    <div className={`relative ${className}`}>
      <Shell 
        className={`${sizes[size]} ${variants[variant]}`}
        strokeWidth={0.7}
        style={{
          filter: 'drop-shadow(0 2px 6px rgba(212, 175, 55, 0.2))',
        }}
      />
    </div>
  );
}

// Horizontal Logo Layout (for navigation bars)
export function LogoHorizontal({ size = 'medium', variant = 'default', className = '' }) {
  const sizes = {
    small: { 
      icon: 'w-7 h-7', 
      text: 'text-xl', 
      subtext: 'text-[7px]',
      gap: 'gap-2.5'
    },
    medium: { 
      icon: 'w-11 h-11', 
      text: 'text-3xl', 
      subtext: 'text-[10px]',
      gap: 'gap-3'
    }
  };

  const variants = {
    default: { 
      icon: 'text-accent', 
      text: 'text-accent', 
      subtext: 'text-accent/70' 
    },
    white: { 
      icon: 'text-white', 
      text: 'text-white', 
      subtext: 'text-white/80' 
    },
    dark: { 
      icon: 'text-text', 
      text: 'text-text', 
      subtext: 'text-text/60' 
    }
  };

  const currentSize = sizes[size];
  const currentVariant = variants[variant];

  return (
    <div className={`flex items-center ${currentSize.gap} ${className}`}>
      <div className="relative">
        <Shell 
          className={`${currentSize.icon} ${currentVariant.icon}`}
          strokeWidth={0.7}
          style={{
            filter: 'drop-shadow(0 2px 6px rgba(212, 175, 55, 0.2))',
          }}
        />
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


