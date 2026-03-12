import styled from '@emotion/styled';
import { theme } from '../styles/theme';

/* ──────── Tier 색상 ──────── */
const TIER_COLORS = {
  Bronze: '#cd7f32',
  Silver: '#b0b0c0',
  Gold: '#f0c040',
  Platinum: '#4fc3f7',
  Diamond: '#7fffd4',
  Master: '#ff9800',
};

const getTierColor = (tier) => TIER_COLORS[tier] ?? theme.colors.textSecondary;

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

const TierRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
`;

const TierBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: ${({ $color }) => `${$color}22`};
  border: 1px solid ${({ $color }) => $color};
  border-radius: ${theme.radius.md};
  padding: 0.4rem 0.9rem;
`;

const TierDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

const TierName = styled.span`
  font-size: 1rem;
  font-weight: 700;
  color: ${({ $color }) => $color};
`;

const RP = styled.span`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${theme.colors.accent};
`;

const BestTier = styled.span`
  font-size: 0.8rem;
  color: ${theme.colors.textSecondary};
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

/* ──────── Component ──────── */
export default function RankedCard({ stat }) {
  if (!stat) return null;

  const {
    currentTier = '',
    currentSubTier = '',
    currentRankPoint = 0,
    bestTier = '',
    bestSubTier = '',
    bestRankPoint = 0,
    roundsPlayed = 0,
    wins = 0,
    kills = 0,
    assists = 0,
    damageDealt = 0,
    kda = 0,
    winRatio = 0,
    avgRank = 0,
  } = stat;

  const tierColor = getTierColor(currentTier);
  const avgDmg = roundsPlayed > 0 ? Math.round(damageDealt / roundsPlayed) : 0;

  const items = [
    { label: '게임 수', value: roundsPlayed },
    { label: '승리', value: wins },
    { label: '승률', value: `${(winRatio * 100).toFixed(1)}%`, highlight: true },
    { label: 'KDA', value: kda?.toFixed(2), highlight: true },
    { label: '평균 순위', value: avgRank?.toFixed(1) },
    { label: '킬', value: kills },
    { label: '어시스트', value: assists },
    { label: '평균 딜량', value: avgDmg, highlight: true },
  ];

  return (
    <Card>
      <CardTitle>랭크 스탯</CardTitle>

      <TierRow>
        <TierBadge $color={tierColor}>
          <TierDot $color={tierColor} />
          <TierName $color={tierColor}>
            {currentTier} {currentSubTier}
          </TierName>
        </TierBadge>
        <RP>{currentRankPoint.toLocaleString()} RP</RP>
        {bestTier && (
          <BestTier>
            최고 달성: {bestTier} {bestSubTier} ({bestRankPoint.toLocaleString()} RP)
          </BestTier>
        )}
      </TierRow>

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
