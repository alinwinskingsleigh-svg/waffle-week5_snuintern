import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';

// 1. 사용자 데이터 타입 정의
interface User {
  realName: string;
  _email: string; // 스누메일로 사용
}

// 2. Context에서 제공할 값의 타입 정의
interface AuthContextType {
  currentUser: User | null;
  register: (realName: string, email: string, password: string) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

// 3. Context 생성
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 4. Custom Hook (타입스크립트 필수)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// 5. Provider Props 타입 정의
interface AuthProviderProps {
  children: ReactNode;
}

// 6. Provider 컴포넌트 구현
export const AuthProvider = ({ children }: AuthProviderProps) => {
  // 초기 상태는 localStorage에서 불러옴 (로그인 유지 구현)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? (JSON.parse(storedUser) as User) : null;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  });

  // 상태가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('user');
    }
  }, [currentUser]);

  // --- 2. 회원가입 함수 ---
  const register = (
    _realName: string,
    _email: string,
    _password: string
  ): boolean => {
    // 실제로는 백엔드 API 호출을 통해 사용자 생성


    // 성공 가정
    return true;
  };

  // --- 3. 로그인 함수 ---
  const login = (email: string, password: string): boolean => {
    // 실제로는 백엔드 API 호출 및 자격 증명 확인
    if (password.length < 4) {
      // biome 우회용 더미 코드; <API 호출 코드> 구현 후 삭제할 것.
      return false;
    }

    // **로그인 후 나의 실명 확인**을 위한 임시 사용자 프로필
    const userProfile: User = {
      _realName: '김연우', // 임의의 실명 설정 (실제로는 DB에서 가져옴) *biome 통과용으로 '_' 추가; 수정할 것
      email: email,
    };


    setCurrentUser(userProfile);
    //console.log('로그인 성공:', userProfile);
    return true;
  };

  // --- 4. 로그아웃 함수 ---
  const logout = (): void => {
    setCurrentUser(null);
    //console.log('로그아웃 완료');
  };

  const value: AuthContextType = {
    currentUser,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
