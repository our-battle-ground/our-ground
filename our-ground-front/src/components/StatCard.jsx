import styled from '@emotion/styled';
import { theme } from '../styles/theme';

/* ──────── Styled ──────── */
const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  padding: 1.5rem;
`;

const CardTitle = styled.h3`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${theme.colors.textSecondary};
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid ${theme.colors.border};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 1rem;
`;

const StatItem = styled.div`
  background: ${theme.colors.surfaceHover};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.md};
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const StatLabel = styled.span`
  font-size: 0.72rem;
  color: ${theme.colors.textSecondary};
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const StatValue = styled.span`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${({ $highlight }) => ($highlight ? theme.colors.accent : theme.colors.text)};
  line-height: 1;
`;

/* ──────── Helpers ──────── */
const pct = (a, b) => (b > 0 ? ((a / b) * 100).toFixed(1) : '0.0');
const avg = (a, b) => (b > 0 ? (a / b).toFixed(2) : '0.00');
const round = (v) => (v != null ? Math.round(v) : '-');

/* ──────── Component ──────── */
export default function StatCard({ stat }) {
  if (!stat) return null;

  const {
    roundsPlayed = 0,
    wins = 0,
    top10s = 0,
    kills = 0,
    assists = 0,
    damageDealt = 0,
    headshotKills = 0,
    longestKill = 0,
    dBnos = 0,
  } = stat;

  const items = [
    { label: '게임 수', value: roundsPlayed },
    { label: '승리', value: wins },
    { label: '승률', value: `${pct(wins, roundsPlayed)}%`, highlight: true },
    { label: '탑 10', value: top10s },
    { label: '탑10율', value: `${pct(top10s, roundsPlayed)}%` },
    { label: '킬', value: kills },
    { label: '어시스트', value: assists },
    { label: '게임당 킬', value: avg(kills, roundsPlayed), highlight: true },
    { label: '평균 딜량', value: round(damageDealt / (roundsPlayed || 1)), highlight: true },
    { label: '헤드샷 킬', value: headshotKills },
    { label: '헤드샷률', value: `${pct(headshotKills, kills)}%` },
    { label: '최장 킬', value: `${Math.round(longestKill)}m` },
    { label: 'DBNO', value: dBnos },
    { label: '게임당 DBNO', value: avg(dBnos, roundsPlayed) },
  ];

  return (
    <Card>
      <CardTitle>일반 스탯</CardTitle>
      <Grid>
        {items.map(({ label, value, highlight }) => (
          <StatItem key={label}>
            <StatLabel>{label}</StatLabel>
            <StatValue $highlight={highlight}>{value}</StatValue>
          </StatItem>
        ))}
      </Grid>
    </Card>
  );
}
