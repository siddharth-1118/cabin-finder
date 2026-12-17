import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShieldPlus, X } from 'lucide-react';

export default function Navbar({
  variant = 'dark',
  savedCount = 0,
  savedActive = false,
  onDirectoryClick,
  onSavedClick,
  onBuildingsClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDark = variant === 'dark';
  const isSky = variant === 'sky';

  const closeMenu = () => setMobileOpen(false);

  const headerClasses = isDark
    ? 'w-full border-b border-white/10 bg-black/15 backdrop-blur-md relative z-30'
    : isSky
      ? 'w-full pt-4 px-4 sm:px-6 relative z-30'
      : 'sticky top-0 z-30 bg-card-white/95 backdrop-blur border-b border-border';

  const containerClasses = isSky
    ? 'max-w-6xl mx-auto px-4 sm:px-5 h-14 sm:h-15 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-[0_10px_30px_-8px_rgba(15,60,150,0.14)] flex items-center justify-between gap-4'
    : 'max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4';

  const brandTextClass = isDark ? 'text-white' : 'text-ink-navy';
  const brandIconClass = isDark
    ? 'bg-white/10 border border-white/15 text-white'
    : 'bg-ink-navy text-white';

  const linkClass = (active = false) => {
    if (isDark) {
      return `min-h-[44px] px-3.5 inline-flex items-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
        active
          ? 'bg-white/15 text-white'
          : 'text-white/80 hover:text-white hover:bg-white/10'
      }`;
    }
    if (isSky) {
      return `min-h-[40px] px-3.5 inline-flex items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        active
          ? 'bg-ink-navy text-white'
          : 'text-text-primary/80 hover:text-ink-navy hover:bg-sky-50'
      }`;
    }
    return `min-h-[44px] px-3.5 inline-flex items-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
      active
        ? 'bg-surface-muted text-ink-navy'
        : 'text-text-secondary hover:text-text-primary hover:bg-surface-muted'
    }`;
  };

  return (
    <header className={headerClasses}>
      <div className={containerClasses}>
        <Link
          to="/"
          onClick={closeMenu}
          className={`inline-flex items-center gap-2.5 font-semibold text-base tracking-tight rounded-lg focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? 'focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d1a]'
              : 'focus-visible:ring-primary'
          } ${brandTextClass}`}
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${brandIconClass}`}
          >
            <ShieldPlus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span>SRM Faculty Finder</span>
        </Link>

        {/* Desktop & Tablet Nav */}
        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1 sm:gap-2">
          {location.pathname !== '/' && (
            <Link to="/" className={linkClass(false)}>
              Home
            </Link>
          )}

          {onDirectoryClick ? (
            <button
              type="button"
              onClick={onDirectoryClick}
              aria-current={!savedActive ? 'page' : undefined}
              className={linkClass(!savedActive)}
            >
              Directory
            </button>
          ) : (
            <Link
              to="/directory"
              className={linkClass(location.pathname === '/directory')}
            >
              Directory
            </Link>
          )}

          {onSavedClick ? (
            <button
              type="button"
              onClick={onSavedClick}
              aria-current={savedActive ? 'page' : undefined}
              className={`${linkClass(savedActive)} gap-1.5`}
            >
              <span>Saved</span>
              {savedCount > 0 && (
                <span
                  className={`min-w-[20px] h-5 px-1.5 rounded-md text-xs font-semibold inline-flex items-center justify-center tabular-nums ${
                    savedActive
                      ? 'bg-white/20 text-white'
                      : isSky
                        ? 'bg-sky-100 text-primary'
                        : 'bg-amber-tint text-amber-text'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </button>
          ) : (
            <Link to="/directory#saved" className={linkClass(false)}>
              Saved
            </Link>
          )}

          {onBuildingsClick ? (
            <button type="button" onClick={onBuildingsClick} className={linkClass(false)}>
              Buildings
            </button>
          ) : (
            <Link to="/directory#buildings" className={linkClass(false)}>
              Buildings
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`sm:hidden w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? 'text-white/90 hover:bg-white/10 focus-visible:ring-amber'
              : 'text-ink-navy hover:bg-surface-muted focus-visible:ring-primary'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`sm:hidden px-4 pb-4 pt-2 flex flex-col gap-1 ${
            isDark
              ? 'border-t border-white/10 bg-[#080e1f]/95 backdrop-blur-lg'
              : isSky
                ? 'mt-2 rounded-2xl border border-white bg-white/95 backdrop-blur-lg shadow-lg'
                : 'border-t border-border bg-card-white'
          }`}
        >
          {location.pathname !== '/' && (
            <Link to="/" onClick={closeMenu} className={`${linkClass(false)} w-full justify-start`}>
              Home
            </Link>
          )}

          {onDirectoryClick ? (
            <button
              type="button"
              onClick={() => {
                onDirectoryClick();
                closeMenu();
              }}
              className={`${linkClass(!savedActive)} w-full justify-start`}
            >
              Directory
            </button>
          ) : (
            <Link
              to="/directory"
              onClick={closeMenu}
              className={`${linkClass(location.pathname === '/directory')} w-full justify-start`}
            >
              Directory
            </Link>
          )}

          {onSavedClick ? (
            <button
              type="button"
              onClick={() => {
                onSavedClick();
                closeMenu();
              }}
              className={`${linkClass(savedActive)} w-full justify-between`}
            >
              <span>Saved</span>
              {savedCount > 0 && (
                <span
                  className={`min-w-[20px] h-5 px-1.5 rounded-md text-xs font-semibold inline-flex items-center justify-center tabular-nums ${
                    savedActive
                      ? 'bg-white/20 text-white'
                      : isSky
                        ? 'bg-sky-100 text-primary'
                        : 'bg-amber-tint text-amber-text'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </button>
          ) : (
            <Link
              to="/directory#saved"
              onClick={closeMenu}
              className={`${linkClass(false)} w-full justify-start`}
            >
              Saved
            </Link>
          )}

          {onBuildingsClick ? (
            <button
              type="button"
              onClick={() => {
                onBuildingsClick();
                closeMenu();
              }}
              className={`${linkClass(false)} w-full justify-start`}
            >
              Buildings
            </button>
          ) : (
            <Link
              to="/directory#buildings"
              onClick={closeMenu}
              className={`${linkClass(false)} w-full justify-start`}
            >
              Buildings
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
