// ── Design Tokens ──
export const C = {
  navy:     '#1B3A4B',
  navyDark: '#102530',
  navyMid:  '#24505F',
  gold:     '#C9A84C',
  goldLight:'#E8C96E',
  goldBg:   '#FBF5E6',
  cream:    '#F7F5F0',
  creamDark:'#EDE9E0',
  white:    '#FFFFFF',
  border:   '#DDD8CE',
  borderDark:'#C8C2B4',
  text:     '#1B3A4B',
  textSec:  '#4A6572',
  textMuted:'#8FA4AE',
  success:  '#1A6B4A',
  successBg:'#E8F5EF',
  danger:   '#B33A3A',
  dangerBg: '#FAEAEA',
  warning:  '#8A6120',
  warningBg:'#FEF8EB',
  info:     '#1B5C8A',
  infoBg:   '#E8F2FA',
};

export const F = {
  display: "'Playfair Display', Georgia, serif",
  body:    "'DM Sans', sans-serif",
  mono:    "'DM Mono', monospace",
};

// Flex helpers
export const row = (gap=0, justify='flex-start', align='center') =>
  ({ display:'flex', flexDirection:'row', alignItems:align, justifyContent:justify, gap });
export const col = (gap=0, align='stretch') =>
  ({ display:'flex', flexDirection:'column', gap, alignItems:align });

// Card base
export const card = (extra={}) => ({
  background: C.white,
  border: `1px solid ${C.border}`,
  borderRadius: 12,
  ...extra,
});
