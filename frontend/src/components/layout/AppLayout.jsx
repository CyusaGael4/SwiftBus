import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Sidebar from './Sidebar.jsx';

const routeTitles = {
  '/dashboard': 'Dashboard',
  '/bookings': 'Bookings',
  '/buses': 'Buses',
  '/schedule': 'Schedule',
  '/routes': 'Routes',
  '/users': 'Users',
};

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { token, loading } = useAuth();
  const location = useLocation();

  // While the phone drawer is open the page behind it must not scroll, and a
  // tap on Escape should close it. The lock is released when the drawer closes
  // or when the viewport grows past the breakpoint that shows the fixed rail.
  useEffect(() => {
    if (!sidebarOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleDesktop = (event) => {
      if (event.matches) setSidebarOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleDesktop);
    };
  }, [sidebarOpen]);

  // Set document title - brand first on login/register/home, page first elsewhere
  useEffect(() => {
    const path = location.pathname;
    const isAuthPage = path === '/login' || path === '/register' || path === '/register/agent';
    const baseTitle = routeTitles[path] || 'Page';
    // Brand first on auth/landing pages: "SwiftBus | Page Name"
    // Page first on all other pages: "Page Name | SwiftBus"
    document.title = isAuthPage ? `SwiftBus | ${baseTitle}` : `${baseTitle} | SwiftBus`;
  }, [location.pathname]);

  // With no session there is nothing to shell yet; let the guard redirect
  // without painting the sidebar for a frame first. A token (even while its
  // profile is still hydrating) keeps the shell on screen.
  if (!token && !loading) {
    return <Outlet />;
  }

  return (
    // The portal keeps every wide table inside its own scroller; this guard
    // stops the page itself from panning sideways on a phone.
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <button
        type="button"
        onClick={() => setSidebarOpen(true)}
        className="fixed left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-[4px] border border-border bg-surface text-navy shadow-sm transition hover:bg-black/[0.02] lg:hidden"
        aria-label="Open navigation"
      >
        <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
          <path
            d="M1 1H19M1 8H19M1 15H19"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="flex min-h-screen flex-col lg:pl-[212px]">
        <main
          key={location.pathname}
          className="flex-1 px-4 pb-10 pt-16 sm:px-5 lg:px-9 lg:pt-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
