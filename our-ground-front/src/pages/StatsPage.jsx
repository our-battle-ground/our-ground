import styled from '@emotion/styled';
import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { pubgStatsAPI } from '../api/backendApi';
import { useAuthStore } from '../store/authStore';
import StatCard from '../components/StatCard';
import RankedCard from '../components/RankedCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { theme } from '../styles/theme';

/* ──────── 상수 ──────── */
const MODES = ['squad', 'squad-fpp', 'duo', 'duo-fpp', 'solo', 'solo-fpp'];
const MODE_LABELS = {
  squad: '스쿼드',
  'squad-fpp': '스쿼드 FPP',
  duo: '듀오',
  'duo-fpp': '듀오 FPP',
  solo: '솔로',
  'solo-fpp': '솔로 FPP',
};
const RANKED_MODES = new Set(['squad', 'squad-fpp']);

const PLATFORM_LABELS = { steam: 'PC (Steam)', psn: 'PlayStation', xbox: 'Xbox' };

/* ──────── 유틸 ──────── */
const formatDate = (str) => {
  if (!str) return '-';
  return new Date(str).toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/* ──────── Styled ──────── */
const Page = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem 4rem;
`;

const PlayerHeader = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
`;

const PlayerName = styled.h1`
  font-size: 2rem;
  font-weight: 900;
  color: ${theme.colors.text};
  letter-spacing: 1px;
`;

const Badge = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #000;
  background: ${theme.colors.accent};
  padding: 0.2rem 0.6rem;
  border-radius: ${theme.radius.sm};
`;

const CachedAt = styled.span`
  font-size: 0.8rem;
  color: ${theme.colors.textSecondary};
  margin-left: auto;
`;

const RefreshBtn = styled.button`
  background: transparent;
  border: 1px solid ${theme.colors.accent};
  color: ${theme.colors.accent};
  border-radius: ${theme.radius.sm};
  padding: 0.35rem 0.9rem;
  font-size: 0.82rem;
  font-weight: 600;
  transition: all ${theme.transition};

  &:hover:not(:disabled) {
    background: ${theme.colors.accentDim};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TabBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${theme.colors.border};
  padding-bottom: 0;
`;

const Tab = styled.button`
  padding: 0.6rem 1rem;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: ${theme.radius.sm} ${theme.radius.sm} 0 0;
  border: 1px solid transparent;
  border-bottom: none;
  transition: all ${theme.transition};
  position: relative;
  bottom: -1px;

  background: ${({ $active }) => ($active ? theme.colors.surface : 'transparent')};
  color: ${({ $active }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
  border-color: ${({ $active }) => ($active ? theme.colors.border : 'transparent')};

  &:hover {
    color: ${theme.colors.text};
  }
`;

const StatsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const NoData = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: ${theme.colors.textSecondary};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  font-size: 0.9rem;
`;

const ErrorBox = styled.div`
  margin-top: 4rem;
  text-align: center;
  color: ${theme.colors.textSecondary};
`;

const ErrorTitle = styled.p`
  font-size: 1.2rem;
  color: ${theme.colors.danger};
  margin-bottom: 0.5rem;
  font-weight: 700;
`;

const BackBtn = styled.button`
  margin-top: 1.25rem;
  background: ${theme.colors.accent};
  color: #000;
  border: none;
  border-radius: ${theme.radius.sm};
  padding: 0.6rem 1.4rem;
  font-weight: 700;
  font-size: 0.9rem;
`;

/* ──────── Component ──────── */
export default function StatsPage() {
  const [searchParams] = useSearchParams();
  const [activeMode, setActiveMode] = useState('squad');
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const nickname = searchParams.get('nickname');
  const platform = searchParams.get('platform');
  const seasonId = searchParams.get('seasonId');

  /* ── 스탯 조회 ── */
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['stats', nickname, platform, seasonId],
    queryFn: () =>
      pubgStatsAPI.getStats({ nickname, platform, seasonId }).then((r) => r.data),
    enabled: !!(nickname && platform && seasonId),
    retry: 1,
  });

  /* ── 강제 갱신 ── */
  const refreshMutation = useMutation({
    mutationFn: () => pubgStatsAPI.refresh({ nickname, platform, seasonId }),
    onSuccess: (res) => {
      toast.success(`갱신 완료 — ${formatDate(res.data?.cachedAt)}`);
      queryClient.invalidateQueries({ queryKey: ['stats', nickname, platform, seasonId] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || '갱신에 실패했습니다.');
    },
  });

  /* ── 렌더링 분기 ── */
  if (!nickname || !platform || !seasonId) {
    return (
      <ErrorBox>
        <ErrorTitle>잘못된 접근입니다.</ErrorTitle>
        <BackBtn onClick={() => navigate('/')}>홈으로</BackBtn>
      </ErrorBox>
    );
  }

  if (isLoading) return <LoadingSpinner label="스탯을 불러오는 중..." />;

  if (isError) {
    const msg = error?.response?.data?.message || '데이터를 불러오지 못했습니다.';
    return (
      <ErrorBox>
        <ErrorTitle>오류 발생</ErrorTitle>
        <p>{msg}</p>
        <BackBtn onClick={() => navigate('/')}>홈으로</BackBtn>
      </ErrorBox>
    );
  }

  const { player, seasonStats = [], rankedStats = [] } = data;

  const currentSeason = seasonStats.find((s) => s.gameMode === activeMode) ?? null;
  const currentRanked =
    RANKED_MODES.has(activeMode) ? (rankedStats.find((r) => r.gameMode === activeMode) ?? null) : null;

  return (
    <Page>
      {/* ─ 플레이어 헤더 ─ */}
      <PlayerHeader>
        <PlayerName>{player.pubgNickname}</PlayerName>
        <Badge>{PLATFORM_LABELS[platform] ?? platform}</Badge>
        <CachedAt>마지막 캐시: {formatDate(player.cachedAt)}</CachedAt>
        {user && (
          <RefreshBtn
            onClick={() => refreshMutation.mutate()}
            disabled={refreshMutation.isPending}
          >
            {refreshMutation.isPending ? '갱신 중...' : '↻ 갱신'}
          </RefreshBtn>
        )}
      </PlayerHeader>

      {/* ─ 게임 모드 탭 ─ */}
      <TabBar>
        {MODES.map((mode) => (
          <Tab
            key={mode}
            $active={activeMode === mode}
            onClick={() => setActiveMode(mode)}
          >
            {MODE_LABELS[mode]}
          </Tab>
        ))}
      </TabBar>

      {/* ─ 스탯 카드 ─ */}
      <StatsStack>
        {currentSeason ? (
          <StatCard stat={currentSeason} />
        ) : (
          <NoData>해당 모드({MODE_LABELS[activeMode]})의 시즌 데이터가 없습니다.</NoData>
        )}

        {RANKED_MODES.has(activeMode) &&
          (currentRanked ? (
            <RankedCard stat={currentRanked} />
          ) : (
            <NoData>랭크 스탯 데이터가 없습니다.</NoData>
          ))}
      </StatsStack>
    </Page>
  );
}
