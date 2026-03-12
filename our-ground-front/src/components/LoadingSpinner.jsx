import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { theme } from '../styles/theme';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: ${({ $full }) => ($full ? 'calc(100vh - 60px)' : '200px')};
`;

const Ring = styled.div`
  width: ${({ $size }) => $size || '48px'};
  height: ${({ $size }) => $size || '48px'};
  border: 3px solid ${theme.colors.border};
  border-top-color: ${theme.colors.accent};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const Label = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 0.9rem;
`;

export default function LoadingSpinner({ label = '불러오는 중...', full = true, size }) {
  return (
    <Wrapper $full={full}>
      <Ring $size={size} />
      {label && <Label>{label}</Label>}
    </Wrapper>
  );
}
