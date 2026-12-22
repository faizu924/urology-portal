import React from 'react';
import { NavLink } from 'react-router-dom';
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

function NavBarContent({ onAlertClick, isBottom = false }) {
  return (
    <>
      {!isBottom && (
        <NavLink to="/" className="blh-logo">
          <BloomLifeLogo />
        </NavLink>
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
  const showTop = navPosition === 'top';
  const showBottom = navPosition === 'bottom';

  return (
    <>
      <header
        className={`floating-nav floating-nav--top ${
          showTop ? 'floating-nav--visible' : 'floating-nav--hidden-top'
        }`}
        aria-hidden={!showTop}
      >
        <NavBarContent onAlertClick={onAlertClick} />
      </header>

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
