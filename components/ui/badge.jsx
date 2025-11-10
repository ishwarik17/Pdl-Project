import React from 'react';

const badgeVariants = {
  default: 'bg-primary text-text border-primary/30',
  secondary: 'bg-secondary text-text border-secondary/30',
  outline: 'text-text border-primary/30',
};

const Badge = React.forwardRef(({ className = '', variant = 'default', ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`
        inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs
        font-semibold transition-colors focus:outline-none focus:ring-2
        focus:ring-accent focus:ring-offset-2
        ${badgeVariants[variant]} ${className}
      `}
      {...props}
    />
  );
});
Badge.displayName = 'Badge';

export { Badge };


