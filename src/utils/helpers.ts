const AVATAR_COLORS = [
  '#1565C0', '#0277BD', '#00838F', '#1B5E20',
  '#4527A0', '#6A1B9A', '#AD1457', '#C62828',
];

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

export function timeAgo(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const s = Math.floor(diffMs / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);

  if (s < 60) return 'agora mesmo';
  if (m < 60) return `há ${m} min`;
  if (h < 24) return `há ${h}h`;
  if (d === 1) return 'ontem';
  if (d < 7) return `há ${d} dias`;
  return new Date(isoString).toLocaleDateString('pt-BR');
}

export function getInitials(nickname: string): string {
  return nickname.slice(0, 2).toUpperCase();
}

export function getAvatarColor(nickname: string): string {
  let hash = 0;
  for (let i = 0; i < nickname.length; i++) {
    hash = nickname.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
