import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/index.css'; // 컨테이너 스타일 사용을 위해 임시 추가

const Home: React.FC = () => {
    const { currentUser } = useAuth();
    
    return (
        <div className="container home-page">
            <h1>세미나 과제 홈 화면</h1>
            {currentUser ? (
                // 로그인 후 나의 실명 확인
                <p className="status-message success">
                    **{currentUser.realName}**님, 환영합니다! 현재 로그인 상태입니다. 
                    <br/>
                    *(새로고침해도 로그인이 유지됩니다)*
                </p>
            ) : (
                <p className="status-message info">
                    로그인되지 않았습니다. 상단바를 이용해 로그인 또는 회원가입을 해주세요.
                </p>
            )}
            <p>
                이 페이지는 React와 TypeScript, Context API를 활용하여 제작되었습니다.
            </p>
        </div>
    );
};

export default Home;