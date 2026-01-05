import { useContext } from 'react';
import AuthContext from '../AuthContext';

export function useAuth() {
  console.log('useAuth hook called');
  // Access the AuthContext to get user and setUser
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  console.log('useAuth context:', context);
  return useContext(AuthContext);
}
