import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FlaskConical,
  ScanLine,
  Scissors,
  Link2,
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import BloomLifeLogo from '../assets/BloomLifeLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/patients', label: 'Patient Records', icon: Users },
  { to: '/lab-tests', label: 'Lab Tests', icon: FlaskConical },
  { to: '/imaging', label: 'Imaging', icon: ScanLine },
  { to: '/surgeries', label: 'Surgeries', icon: Scissors },
  { to: '/follow-ups', label: 'Follow-ups', icon: Link2 },
];

function NavBarContent({
  onAlertClick,
  isBottom = false,
  mobileMenuOpen = false,
  onToggleMobileMenu,
}) {
  return (
    <>
      {!isBottom && (
        <div className="nav-left-group">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <NavLink to="/" className="blh-logo">
            <BloomLifeLogo />
          </NavLink>
        </div>
      )}

      <nav className="nav-links" aria-label="Primary Navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            <Icon size={15} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {!isBottom && (
        <div className="nav-right">
          <button
            type="button"
            className="notif-btn"
            onClick={onAlertClick}
            title="Clinical Alerts"
            aria-label="Clinical Alerts"
          >
            <Bell size={16} />
            <span className="notif-badge">1</span>
          </button>
          <button
            type="button"
            className="doctor-pill"
            onClick={onAlertClick}
            title="Dr. Vikram Rao"
          >
            <span className="doctor-avatar">VR</span>
            <ChevronDown size={14} color="#4b5563" />
          </button>
          <button
            type="button"
            className="notif-btn"
            onClick={onAlertClick}
            title="Logout"
            aria-label="Logout"
          >
            <LogOut size={15} color="#4b5563" />
          </button>
        </div>
      )}
    </>
  );
}

export default function FloatingNav({ navPosition, onAlertClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const showTop = navPosition === 'top';
  const showBottom = navPosition === 'bottom';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`floating-nav floating-nav--top ${
          showTop ? 'floating-nav--visible' : 'floating-nav--hidden-top'
        }`}
      >
        <NavBarContent
          onAlertClick={onAlertClick}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />
      </header>

      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'mobile-nav-drawer--open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`
            }
          >
            <Icon size={17} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <footer
        className={`floating-nav floating-nav--bottom ${
          showBottom ? 'floating-nav--visible' : 'floating-nav--hidden-bottom'
        }`}
        aria-hidden={!showBottom}
      >
        <NavBarContent onAlertClick={onAlertClick} isBottom />
      </footer>
    </>
  );
}
