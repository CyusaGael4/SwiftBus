import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import busLogo from '../assets/icons/bus logo.png';
import Brand from '../components/ui/Brand.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function NotFoundPage() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'Page not found | SwiftBus';
  }, []);

  const homeForUser = !user
    ? { to: '/', label: 'Back to home', stop: 'Home' }
    : user.role === 'passenger'
      ? { to: '/passenger/dashboard', label: 'Back to my trips', stop: 'My trips' }
      : { to: '/dashboard', label: 'Back to dashboard', stop: 'Dashboard' };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="passenger-shell flex h-16 items-center justify-between">
        <Link to="/" aria-label="SwiftBus home" className="shrink-0">
          <Brand onLight />
        </Link>
        <Link
          to="/help"
          className="text-[12.5px] font-medium text-muted transition hover:text-navy"
        >
          Need help?
        </Link>
      </header>

      <main className="passenger-shell flex flex-1 items-center py-10 sm:py-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,404px)] lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Error 404
            </p>
            <h1 className="mt-3 max-w-[13ch] text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-navy sm:text-[52px]">
              This stop isn&apos;t on the route.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
              The page you followed doesn&apos;t exist, or the link is out of date. Your
              bookings and tickets are unaffected &mdash; head back and pick up where you
              left off.
            </p>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Link
                to={homeForUser.to}
                className="inline-flex h-12 items-center justify-center rounded-[4px] bg-accent px-6 text-[13.5px] font-semibold text-white transition hover:bg-accent/90"
              >
                {homeForUser.label}
              </Link>
              <Link
                to="/search"
                className="inline-flex h-12 items-center justify-center rounded-[4px] border border-navy/20 px-5 text-[13px] font-medium text-navy transition hover:border-navy/40"
              >
                Find a trip
              </Link>
            </div>

            <p className="mt-6 text-[12.5px] text-muted">
              Still stuck?{' '}
              <Link
                to="/help"
                className="font-medium text-navy underline decoration-border underline-offset-4 transition hover:text-accent hover:decoration-accent"
              >
                Visit the help centre
              </Link>
              .
            </p>
          </div>

          {/* A route diagram makes the error feel like part of the network
              rather than a dead end. The dashed line stops before the last
              marker to show the missing destination. */}
          <div className="relative overflow-hidden rounded-[8px] bg-navy px-7 py-8 text-cream sm:px-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-12 select-none text-[160px] font-semibold leading-none tracking-[-0.06em] text-white/[0.05]"
            >
              404
            </span>

            <p className="relative text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/50">
              Route status
            </p>
            <p className="relative mt-2 text-[21px] font-semibold leading-snug text-cream">
              No service on this route
            </p>

            <div className="relative mt-9">
              <span className="absolute left-2 right-2 top-1/2 border-t border-dashed border-cream/25" />
              <div className="relative flex items-center justify-between">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-cream/60 bg-navy" />
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent shadow-[0_10px_24px_rgba(0,0,0,0.28)]">
                  <img src={busLogo} alt="" className="h-6 w-6 object-contain" />
                </span>
                <span className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-cream/40 bg-navy" />
              </div>
            </div>

            <div className="relative mt-3 flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.14em] text-cream/45">
              <span>You are here</span>
              <span>Not found</span>
            </div>

            <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/45">
                  Next stop
                </p>
                <p className="mt-1.5 text-[14px] font-semibold text-cream">
                  {homeForUser.stop}
                </p>
              </div>
              <Link
                to={homeForUser.to}
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[4px] border border-cream/25 px-3.5 text-[12px] font-medium text-cream transition hover:bg-white/10"
              >
                Head back
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path
                    d="M1 5h11M8.5 1.5 12 5 8.5 8.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="passenger-shell flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border py-5 text-[12px] text-muted">
        <Link to="/terms" className="transition hover:text-navy hover:underline">
          Terms of use
        </Link>
        <Link to="/privacy" className="transition hover:text-navy hover:underline">
          Privacy policy
        </Link>
        <span className="text-muted/70">
          &copy; {new Date().getFullYear()} SwiftBus
        </span>
      </footer>
    </div>
  );
}
