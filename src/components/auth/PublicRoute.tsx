import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyToken } from '@/lib/api/authApi';
import LoadingScreen from '@/components/screens/LoadingScreen';

interface PublicRouteProps {
  children: React.ReactNode;
}

export function PublicRoute({ children }: PublicRouteProps) {
  const [isChecking, setIsChecking] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      if (typeof window === 'undefined') {
        setIsChecking(false);
        return;
      }

      const token = localStorage.getItem('authToken');

      if (!token) {
        setIsChecking(false);
        return;
      }

      try {
        await verifyToken(token);
        navigate('/', { replace: true });
      } catch (error) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('username');
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [navigate]);

  if (isChecking) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}