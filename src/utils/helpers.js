const AVATAR_COLORS = [
  { bg: '#dbeafe', color: '#1d4ed8' },
  { bg: '#fce7f3', color: '#be185d' },
  { bg: '#ffedd5', color: '#c2410c' },
  { bg: '#dcfce7', color: '#15803d' },
  { bg: '#f3e8ff', color: '#7e22ce' },
];

export function getAvatarStyle(name = '') {
  const code = name ? name.charCodeAt(0) : 0;
  return AVATAR_COLORS[code % AVATAR_COLORS.length];
}

export function getStatusBadgeClass(status = '') {
  const s = status.toLowerCase();
  if (['completed', 'consultation', 'active'].includes(s)) return 'badge badge--green';
  if (['in progress', 'recovering'].includes(s)) return 'badge badge--blue';
  if (['waiting', 'pending', 'admitted'].includes(s)) return 'badge badge--amber';
  if (['scheduled', 'ordered', 'pre-op'].includes(s)) return 'badge badge--purple';
  if (['cancelled'].includes(s)) return 'badge badge--red';
  return 'badge badge--gray';
}
