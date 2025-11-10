import React from 'react';

const Progress = React.forwardRef(({ className = '', value = 0, max = 100, ...props }, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div
      ref={ref}
      className={`
        relative h-4 w-full overflow-hidden rounded-full bg-primary/20
        ${className}
      `}
      {...props}
    >
      <div
        className="h-full w-full flex-1 bg-accent transition-all"
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  );
});
Progress.displayName = 'Progress';

export { Progress };


