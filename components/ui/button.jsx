import React from 'react';

const buttonVariants = {
  default: 'bg-accent text-text hover:bg-accent/90',
  outline: 'border border-primary/30 bg-transparent hover:bg-primary/10',
  ghost: 'hover:bg-primary/10',
  link: 'text-accent underline-offset-4 hover:underline',
};

const buttonSizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 rounded-md px-3',
  lg: 'h-11 rounded-md px-8',
  icon: 'h-10 w-10',
};

const Button = React.forwardRef(
  ({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={`
          inline-flex items-center justify-center rounded-md text-sm font-medium
          transition-colors focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50
          ${buttonVariants[variant]} ${buttonSizes[size]} ${className}
        `}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };


