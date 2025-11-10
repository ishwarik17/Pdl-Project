import React, { createContext, useContext, useState } from 'react';

const SidebarContext = createContext(undefined);

export function SidebarProvider({ children, ...props }) {
  const [open, setOpen] = useState(false);
  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      <div {...props}>{children}</div>
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within SidebarProvider');
  }
  return context;
}

export function Sidebar({ className = '', ...props }) {
  const { open } = useSidebar();
  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 h-screen w-64 -translate-x-full
        transition-transform duration-300 md:translate-x-0
        ${open ? 'translate-x-0' : ''} ${className}
      `}
      {...props}
    />
  );
}

export function SidebarHeader({ className = '', ...props }) {
  return <div className={`flex h-16 items-center border-b ${className}`} {...props} />;
}

export function SidebarContent({ className = '', ...props }) {
  return <div className={`flex-1 overflow-auto py-4 ${className}`} {...props} />;
}

export function SidebarGroup({ className = '', ...props }) {
  return <div className={`px-3 py-2 ${className}`} {...props} />;
}

export function SidebarGroupLabel({ className = '', ...props }) {
  return <div className={`mb-2 px-2 text-xs font-semibold ${className}`} {...props} />;
}

export function SidebarGroupContent({ className = '', ...props }) {
  return <div className={`space-y-1 ${className}`} {...props} />;
}

export function SidebarMenu({ className = '', ...props }) {
  return <ul className={`space-y-1 ${className}`} {...props} />;
}

export function SidebarMenuItem({ className = '', ...props }) {
  return <li className={className} {...props} />;
}

export function SidebarMenuButton({ asChild = false, className = '', ...props }) {
  const Comp = asChild ? React.Fragment : 'button';
  return <Comp className={`w-full justify-start ${className}`} {...props} />;
}

export function SidebarTrigger({ className = '', ...props }) {
  const { setOpen, open } = useSidebar();
  return (
    <button
      className={className}
      onClick={() => setOpen(!open)}
      {...props}
    >
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  );
}


