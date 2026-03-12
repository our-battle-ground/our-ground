import styled from '@emotion/styled';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuthStore } from '../store/authStore';
import { theme } from '../styles/theme';

/* ──────── Styled ──────── */
const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 200;
  height: 60px;
  background: ${theme.colors.surface};
  border-bottom: 2px solid ${theme.colors.accent};
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.25rem;
  font-weight: 800;
  color: ${theme.colors.accent};
  letter-spacing: 3px;
  text-transform: uppercase;
  user-select: none;
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const NavLink = styled(Link)`
  color: ${theme.colors.textSecondary};
  font-size: 0.9rem;
  padding: 0.35rem 0.7rem;
  border-radius: ${theme.radius.sm};
  transition: color ${theme.transition};
  &:hover {
    color: ${theme.colors.text};
  }
`;

const Nickname = styled.span`
  color: ${theme.colors.accent};
  font-size: 0.9rem;
  font-weight: 600;
`;

const Btn = styled.button`
  padding: 0.38rem 1rem;
  border-radius: ${theme.radius.sm};
  font-size: 0.875rem;
  font-weight: 600;
  transition: all ${theme.transition};
  background: ${({ $primary }) => ($primary ? theme.colors.accent : 'transparent')};
  color: ${({ $primary }) => ($primary ? '#000' : theme.colors.textSecondary)};
  border: 1px solid
    ${({ $primary }) => ($primary ? theme.colors.accent : theme.colors.border)};

  &:hover {
    background: ${({ $primary }) => ($primary ? theme.colors.accentHover : theme.colors.surfaceHover)};
    color: ${({ $primary }) => ($primary ? '#000' : theme.colors.text)};
  }
`;

/* ──────── Component ──────── */
export default function Navbar() {
  const { user, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    toast.info('로그아웃되었습니다.');
    navigate('/');
  };

  return (
    <Nav>
      <Logo to="/">PUBG TRACKER</Logo>
      <NavRight>
        <NavLink to="/">홈</NavLink>
        {user ? (
          <>
            <Nickname>{user.nickname}</Nickname>
            <Btn onClick={handleLogout}>로그아웃</Btn>
          </>
        ) : (
          <>
            <NavLink to="/login">로그인</NavLink>
            <Btn $primary onClick={() => navigate('/signup')}>
              회원가입
            </Btn>
          </>
        )}
      </NavRight>
    </Nav>
  );
}
