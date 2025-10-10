import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Header.css';

const Header: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="main-header">
      <Link to="/" className="logo">
        스누 동아리 과제
      </Link>
      <nav>
        {currentUser ? (
          // 로그인한 경우: 나의 실명과 "로그아웃" 버튼
          <div className="user-info">
            <span className="user-name">
              {/* 로그인 후에 나의 실명 확인 */}
              환영합니다, {currentUser.realName}님!
            </span>
            <button onClick={handleLogout} className="nav-button">
              로그아웃
            </button>
          </div>
        ) : (
          // 로그인하지 않은 경우: "로그인", "회원가입" 버튼
          <div className="auth-buttons">
            <Link to="/login" className="nav-button">
              로그인
            </Link>
            <Link to="/register" className="nav-button primary">
              회원가입
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
