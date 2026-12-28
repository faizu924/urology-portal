import React from 'react';
import { CheckCircle2, Clock, Hourglass, Calendar, XCircle } from 'lucide-react';
import { getStatusBadgeClass } from '../utils/helpers';

export default function StatusBadge({ status }) {
  const s = (status || '').toLowerCase();
  let Icon = CheckCircle2;
  if (s === 'in progress' || s === 'recovering') Icon = Clock;
  else if (s === 'waiting' || s === 'pending' || s === 'admitted') Icon = Hourglass;
  else if (s === 'scheduled' || s === 'ordered' || s === 'pre-op') Icon = Calendar;
  else if (s === 'cancelled') Icon = XCircle;

  return (
    <span className={getStatusBadgeClass(status)}>
      <Icon size={12} />
      {status}
    </span>
  );
}
