import React, { useEffect, useState } from 'react';
import { Outlet, useSearchParams, useNavigate } from 'react-router-dom';
import LoadingOverlay from '@/components/ui/LoadingOverlay';
import AuthPage from '@/pages/Auth/AuthPage';

const AuthWrapper: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthentication = () => {
      // Limpiar parámetros problemáticos de URL
      const sessionParam = searchParams.get('session');
      if (sessionParam && (sessionParam === 'unauthorized_access' || sessionParam === 'refresh_token_not_found')) {
        console.log('Limpiando parámetro problemático:', sessionParam);
        navigate(window.location.pathname, { replace: true });
        setLoading(false);
        return;
      }

      // Verificar múltiples posibles claves de localStorage
      const possibleKeys = [
        'sb-auth-token',
        'sb-xnpkzkrhotpcyaddxxoe-auth-token',
        'supabase.auth.token'
      ];

      let authenticated = false;

      for (const key of possibleKeys) {
        try {
          const storedToken = localStorage.getItem(key);
          if (storedToken) {
            const parsedToken = JSON.parse(storedToken);
            
            console.log('🔍 Verificando token almacenado:', key, {
              hasUser: !!parsedToken.user,
              hasSession: !!parsedToken.session,
              hasAccessToken: !!parsedToken.access_token,
              authenticated: !!parsedToken.authenticated
            });

            // Verificar diferentes formatos de token
            if (
              (parsedToken && parsedToken.access_token) || // Formato Supabase
              (parsedToken && parsedToken.session) ||      // Formato JWT
              (parsedToken && parsedToken.authenticated && parsedToken.user) // Nuestro formato
            ) {
              console.log('✅ Token válido encontrado:', key);
              setIsAuthenticated(true);
              authenticated = true;
              break;
            }
          }
        } catch (error) {
          console.error(`Error verificando auth con clave ${key}:`, error);
          localStorage.removeItem(key);
        }
      }

      if (!authenticated) {
        console.log('❌ No se encontró autenticación válida');
        // Limpiar cualquier token corrupto
        possibleKeys.forEach(key => {
          if (localStorage.getItem(key)) {
            try {
              JSON.parse(localStorage.getItem(key)!);
            } catch {
              localStorage.removeItem(key);
            }
          }
        });
      }
      
      setLoading(false);
    };

    checkAuthentication();
  }, [searchParams, navigate]);

  if (loading) {
    return <LoadingOverlay />;
  }

  if (!isAuthenticated) {
    console.log('🔐 Mostrando página de autenticación (solo email)');
    return <AuthPage />;
  }

  console.log('✅ Usuario autenticado, mostrando contenido principal');
  return <Outlet />;
};

export default AuthWrapper;
