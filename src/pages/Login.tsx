import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      // 3. 로그인: 스누메일, 비밀번호를 작성하면 완료
      login(email, password);

      // "로그인" 버튼을 누르면 로그인한 홈 화면으로 돌아갑니다.
      navigate('/');
    } else {
      alert('이메일과 비밀번호를 입력해주세요.');
    }
  };

  return (
    <div className="container">
      <h2>로그인</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <InputField
          label="이메일 (스누메일)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required={true}
          placeholder="snu@snu.ac.kr"
        />
        <InputField
          label="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required={true}
          placeholder="비밀번호"
        />

        <Button type="submit" disabled={!isFormValid}>
          로그인
        </Button>

        <p className="link-text">
          아직 계정이 없으신가요? <Link to="/register">회원가입</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
