import styled from '@emotion/styled';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authAPI } from '../api/backendApi';
import { useAuthStore } from '../store/authStore';
import { theme } from '../styles/theme';

/* JWT payload 디코딩 (라이브러리 없이) */
const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

/* ──────── Styled ──────── */
const Page = styled.div`
  min-height: calc(100vh - 60px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: radial-gradient(ellipse at 50% 0%, #1c1400 0%, ${theme.colors.bg} 65%);
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  padding: 2.5rem;
  width: 100%;
  max-width: 420px;
  box-shadow: ${theme.shadow};
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${theme.colors.accent};
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
`;

const CardSub = styled.p`
  font-size: 0.85rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 2rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Label = styled.label`
  font-size: 0.75rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${theme.colors.textSecondary};
`;

const Input = styled.input`
  background: ${theme.colors.surfaceHover};
  border: 1px solid ${({ $error }) => ($error ? theme.colors.danger : theme.colors.border)};
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.text};
  padding: 0.7rem 0.9rem;
  font-size: 0.95rem;
  transition: border-color ${theme.transition};

  &:focus {
    border-color: ${({ $error }) => ($error ? theme.colors.danger : theme.colors.accent)};
  }
  &::placeholder {
    color: ${theme.colors.textMuted};
  }
`;

const ErrorMsg = styled.p`
  font-size: 0.78rem;
  color: ${theme.colors.danger};
  margin-top: 0.15rem;
`;

const SubmitBtn = styled.button`
  margin-top: 0.5rem;
  background: ${({ disabled }) => (disabled ? theme.colors.border : theme.colors.accent)};
  color: #000;
  border: none;
  border-radius: ${theme.radius.sm};
  padding: 0.85rem;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: background ${theme.transition};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};

  &:hover:not(:disabled) {
    background: ${theme.colors.accentHover};
  }
`;

const Footer = styled.p`
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.85rem;
  color: ${theme.colors.textSecondary};

  a {
    color: ${theme.colors.accent};
    font-weight: 600;
    &:hover {
      text-decoration: underline;
    }
  }
`;

/* ──────── Component ──────── */
export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = '이메일을 입력하세요.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = '올바른 이메일 형식이 아닙니다.';
    if (!form.password) e.password = '비밀번호를 입력하세요.';
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);

    setLoading(true);
    try {
      const res = await authAPI.login(form);
      const { accessToken } = res.data;
      const payload = parseJwt(accessToken);
      setAuth(accessToken, {
        userId: payload?.userId,
        email: payload?.email,
        nickname: payload?.nickname,
      });
      toast.success(`환영합니다, ${payload?.nickname}!`);
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.message || '이메일 또는 비밀번호가 올바르지 않습니다.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Card>
        <CardTitle>로그인</CardTitle>
        <CardSub>계정에 로그인하여 스탯을 갱신하세요</CardSub>

        <Form onSubmit={handleSubmit} noValidate>
          <Field>
            <Label>이메일</Label>
            <Input
              type="email"
              name="email"
              placeholder="user@example.com"
              value={form.email}
              onChange={handleChange}
              $error={!!errors.email}
              autoComplete="email"
            />
            {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
          </Field>

          <Field>
            <Label>비밀번호</Label>
            <Input
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              $error={!!errors.password}
              autoComplete="current-password"
            />
            {errors.password && <ErrorMsg>{errors.password}</ErrorMsg>}
          </Field>

          <SubmitBtn type="submit" disabled={loading}>
            {loading ? '로그인 중...' : '로그인'}
          </SubmitBtn>
        </Form>

        <Footer>
          계정이 없으신가요? <Link to="/signup">회원가입</Link>
        </Footer>
      </Card>
    </Page>
  );
}
