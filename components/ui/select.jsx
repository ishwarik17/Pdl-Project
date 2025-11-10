import React, { useState, useRef, useEffect } from 'react';

const SelectContext = React.createContext();

export function Select({ children, value, onValueChange, ...props }) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen }}>
      <div ref={selectRef} className="relative" {...props}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ children, className = '', ...props }) {
  const { open, setOpen } = React.useContext(SelectContext);
  return (
    <button
      type="button"
      className={`
        flex h-10 w-full items-center justify-between rounded-md border
        border-primary/30 bg-white/50 px-3 py-2 text-sm ring-offset-background
        placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-accent
        focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
      onClick={() => setOpen(!open)}
      {...props}
    >
      {children}
      <svg
        className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

export function SelectValue({ placeholder = 'Select...', ...props }) {
  const { value } = React.useContext(SelectContext);
  return <span {...props}>{value || placeholder}</span>;
}

export function SelectContent({ children, className = '', ...props }) {
  const { open } = React.useContext(SelectContext);
  if (!open) return null;
  return (
    <div
      className={`
        absolute z-50 min-w-[8rem] overflow-hidden rounded-md border
        border-primary/30 bg-white shadow-md
        ${className}
      `}
      {...props}
    >
      <div className="p-1">{children}</div>
    </div>
  );
}

export function SelectItem({ children, value: itemValue, className = '', ...props }) {
  const { value, onValueChange, setOpen } = React.useContext(SelectContext);
  return (
    <div
      className={`
        relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5
        text-sm outline-none hover:bg-primary/10 focus:bg-primary/10
        ${value === itemValue ? 'bg-primary/20' : ''} ${className}
      `}
      onClick={() => {
        onValueChange(itemValue);
        setOpen(false);
      }}
      {...props}
    >
      {children}
    </div>
  );
}


