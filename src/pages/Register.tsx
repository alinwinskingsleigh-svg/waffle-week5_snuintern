import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
  const [realName, setRealName] = useState('');
  const [email, setEmail] = useState(''); // 스누메일
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  // 버튼 활성화 조건: 모든 필드 입력 + 비밀번호 일치
  const isFormValid =
    realName.trim() !== '' &&
    email.trim() !== '' &&
    password !== '' &&
    passwordConfirm !== '' &&
    password === passwordConfirm;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      // 2. 회원가입 완료: 실명, 비밀번호, 스누메일 작성
      register(realName, email, password);

      // "회원가입" 버튼을 누르면 로그인하지 않은 홈 화면으로 돌아갑니다.
      navigate('/');
    } else {
      alert('모든 필수 항목을 입력하고 비밀번호를 일치시켜주세요.');
    }
  };

  return (
    <div className="container">
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <InputField
          label="실명"
          value={realName}
          onChange={(e) => setRealName(e.target.value)}
          required={true}
          placeholder="김연우"
        />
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
          placeholder="6자 이상"
        />
        <InputField
          label="비밀번호 확인"
          type="password"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
          required={true}
          placeholder="비밀번호 재입력"
        />

        <Button type="submit" disabled={!isFormValid}>
          회원가입 완료
        </Button>
        {!isFormValid && (
          <p className="error-text">
            모든 항목을 입력해야 버튼이 활성화됩니다.
          </p>
        )}
      </form>
    </div>
  );
};

export default Register;
