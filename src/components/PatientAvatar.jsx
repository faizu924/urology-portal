import React from 'react';
import { getAvatarStyle } from '../utils/helpers';

export default function PatientAvatar({ name }) {
  const style = getAvatarStyle(name);
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <span
      className="patient-avatar"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {initial}
    </span>
  );
}
