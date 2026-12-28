import React from 'react';
import { useScrollDirection } from '../hooks/useScrollDirection';
import FloatingNav from '../components/FloatingNav';
import ToastContainer from '../components/ToastContainer';

export default function MainLayout({ children, toasts, onAlertClick }) {
  const navPosition = useScrollDirection();

  return (
    <div className="app-shell">
      <FloatingNav navPosition={navPosition} onAlertClick={onAlertClick} />
      <ToastContainer toasts={toasts} />
      <main className="page-container">{children}</main>
    </div>
  );
}
