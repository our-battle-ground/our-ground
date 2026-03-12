import styled from '@emotion/styled';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authAPI } from '../api/backendApi';
import { theme } from '../styles/theme';

/* ──────── Styled (LoginPage와 동일한 스타일 재사용 목적으로 인라인 선언) ──────── */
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
export default function SignupPage() {
  const [form, setForm] = useState({ email: '', nickname: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = '이메일을 입력하세요.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = '올바른 이메일 형식이 아닙니다.';
    if (!form.nickname.trim()) e.nickname = '닉네임을 입력하세요.';
    else if (form.nickname.length < 2) e.nickname = '닉네임은 2자 이상이어야 합니다.';
    if (!form.password) e.password = '비밀번호를 입력하세요.';
    else if (form.password.length < 6) e.password = '비밀번호는 6자 이상이어야 합니다.';
    if (form.password !== form.confirm) e.confirm = '비밀번호가 일치하지 않습니다.';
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
      await authAPI.signup({
        email: form.email,
        nickname: form.nickname,
        password: form.password,
      });
      toast.success('회원가입 성공! 로그인해주세요.');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || '회원가입에 실패했습니다.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Card>
        <CardTitle>회원가입</CardTitle>
        <CardSub>계정을 만들어 스탯 갱신 기능을 사용하세요</CardSub>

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
            <Label>닉네임</Label>
            <Input
              type="text"
              name="nickname"
              placeholder="사용할 닉네임"
              value={form.nickname}
              onChange={handleChange}
              $error={!!errors.nickname}
              autoComplete="username"
            />
            {errors.nickname && <ErrorMsg>{errors.nickname}</ErrorMsg>}
          </Field>

          <Field>
            <Label>비밀번호</Label>
            <Input
              type="password"
              name="password"
              placeholder="6자 이상"
              value={form.password}
              onChange={handleChange}
              $error={!!errors.password}
              autoComplete="new-password"
            />
            {errors.password && <ErrorMsg>{errors.password}</ErrorMsg>}
          </Field>

          <Field>
            <Label>비밀번호 확인</Label>
            <Input
              type="password"
              name="confirm"
              placeholder="비밀번호 재입력"
              value={form.confirm}
              onChange={handleChange}
              $error={!!errors.confirm}
              autoComplete="new-password"
            />
            {errors.confirm && <ErrorMsg>{errors.confirm}</ErrorMsg>}
          </Field>

          <SubmitBtn type="submit" disabled={loading}>
            {loading ? '가입 중...' : '회원가입'}
          </SubmitBtn>
        </Form>

        <Footer>
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </Footer>
      </Card>
    </Page>
  );
}
