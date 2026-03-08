import React, { createContext, useState, useEffect } from 'react';
import { AuthService } from '../core/services/AuthService';

// 🔥 Auto mock in development
const USE_MOCK_AUTH = __DEV__ ||  true;

type User = {
  id: string;
  phone?: string | null;
  email?: string | null;
  role: string;
} | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  requestOtp: (identifier: string) => Promise<boolean>;
  verifyOtp: (
    identifier: string,
    otp: string,
    role: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);
  const authService = AuthService.getInstance();

  // 🔁 Restore session on app start
  useEffect(() => {
    const checkSession = async () => {
      const sessionUser = await authService.getSession();
      setUser(sessionUser);
      setLoading(false);
    };

    checkSession();
  }, []);

  // 📩 SEND OTP
  const requestOtp = async (identifier: string) => {
    if (USE_MOCK_AUTH) {
      console.log('🔥 MOCK OTP SENT TO:', identifier);
      return true;
    }

    return await authService.requestOtp(identifier);
  };

  // 🔐 VERIFY OTP
  const verifyOtp = async (
    identifier: string,
    otp: string,
    role: string
  ): Promise<boolean> => {
    // 🔥 MOCK AUTH MODE
    if (USE_MOCK_AUTH) {
      // Accept only this OTP
      if (otp !== '123456') {
        console.log('❌ Wrong mock OTP');
        return false;
      }

      const mockUser = {
        id: 'dev-user-001',
        phone: identifier,
        email: identifier || "customer@gmail.com",
        role,
      };

      setUser(mockUser);

      console.log('✅ MOCK LOGIN SUCCESS', mockUser);
      return true;
    }

    // ✅ REAL SUPABASE
    const userData = await authService.verifyOtp(
      identifier,
      otp,
      role
    );

    if (userData) {
      setUser(userData);
      return true;
    }

    return false;
  };

  // 🚪 LOGOUT
  const logout = async () => {
    if (!USE_MOCK_AUTH) {
      await authService.logout();
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, requestOtp, verifyOtp, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// import React, { createContext, useState, useEffect } from 'react';
// import { AuthService } from '../core/services/AuthService';
// const USE_MOCK_AUTH = __DEV__;

// type User = {
//   id: string;
//   phone?: string | null;
//   email?: string | null;
//   role: string;
// } | null;

// type AuthContextType = {
//   user: User;
//   loading: boolean;
//   requestOtp: (identifier: string) => Promise<boolean>;
//   verifyOtp: (
//     identifier: string,
//     otp: string,
//     role: string
//   ) => Promise<boolean>;
//   logout: () => Promise<void>;
// };

// export const AuthContext = createContext<AuthContextType>(
//   {} as AuthContextType
// );

// export const AuthProvider = ({
//   children,
// }: {
//   children: React.ReactNode;
// }) => {
//   const [user, setUser] = useState<User>(null);
//   const [loading, setLoading] = useState(true);
//   const authService = AuthService.getInstance();

//   // 🔁 Restore session on app start
//   useEffect(() => {
//     const checkSession = async () => {
//       const sessionUser = await authService.getSession();
//       setUser(sessionUser);
//       setLoading(false);
//     };

//     checkSession();
//   }, []);

//   // 📩 Send OTP (email or phone)
//   const requestOtp = async (identifier: string) => {
//     return await authService.requestOtp(identifier);
//   };

//   // 🔐 Verify OTP
//   const verifyOtp = async (
//     identifier: string,
//     otp: string,
//     role: string
//   ): Promise<boolean> => {
//     const userData = await authService.verifyOtp(
//       identifier,
//       otp,
//       role
//     );

//     if (userData) {
//       setUser(userData);
//       return true;
//     }

//     return false;
//   };

//   // 🚪 Logout
//   const logout = async () => {
//     await authService.logout();
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, loading, requestOtp, verifyOtp, logout }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };