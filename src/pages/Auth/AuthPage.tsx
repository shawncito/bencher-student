import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Mail, CheckCircle, AlertCircle } from 'lucide-react';

const AuthPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [checkingStoredAuth, setCheckingStoredAuth] = useState(true);

  // Verificar si ya hay autenticación almacenada al cargar
  useEffect(() => {
    const checkStoredAuth = () => {
      try {
        const storedAuth = localStorage.getItem('sb-auth-token');
        if (storedAuth) {
          const authData = JSON.parse(storedAuth);
          if (authData?.authenticated && authData?.user) {
            console.log('✅ Usuario ya autenticado:', authData.user.email);
            // Usuario ya está autenticado, recargar la página para ir al dashboard
            window.location.reload();
            return;
          }
        }
      } catch (error) {
        console.log('⚠️ Error verificando auth almacenada:', error);
        // Limpiar storage corrupto
        localStorage.removeItem('sb-auth-token');
      }
      setCheckingStoredAuth(false);
    };

    checkStoredAuth();
  }, []);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (!email.trim()) {
      setError('Por favor ingresa tu email');
      setLoading(false);
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor ingresa un email válido');
      setLoading(false);
      return;
    }

    try {
      console.log('🔍 Intentando acceso con email:', email);

      // Llamar a un endpoint que verifique si el usuario existe y ha activado su cuenta
      const response = await fetch('/api/auth/email-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Error HTTP ${response.status}`);
      }

      if (data.success && data.user) {
        // Usuario verificado y cuenta activada - crear sesión
        const authData = {
          user: data.user,
          session: data.session_token,
          access_token: data.access_token,
          authenticated: true,
          login_method: 'email',
          login_time: new Date().toISOString(),
        };
        
        localStorage.setItem('sb-auth-token', JSON.stringify(authData));
        
        setMessage('¡Acceso autorizado! Redirigiendo...');
        
        // Redirigir después de un momento
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        // Usuario no encontrado o cuenta no activada
        setError(data.message || 'Cuenta no encontrada o no activada. Verifica que hayas recibido y usado el enlace de invitación por email.');
      }
    } catch (err: any) {
      console.error('❌ Error en login por email:', err);
      setError(err.message || 'Error al verificar el email. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  // Mostrar loader mientras se verifica autenticación almacenada
  if (checkingStoredAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="flex flex-col items-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600">Verificando acceso...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl text-blue-600">
            <Mail className="h-8 w-8" />
            Portal Estudiantil
          </CardTitle>
          <p className="text-gray-600 mt-2">
            Acceso para estudiantes registrados
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Mensaje de información */}
          <Alert className="border-blue-200 bg-blue-50">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>¿Eres nuevo?</strong> Primero debes ser registrado por un administrador. 
              Recibirás un email con un enlace para activar tu cuenta.
            </AlertDescription>
          </Alert>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Institucional
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.email@unadeca.net"
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                autoComplete="email"
              />
              <p className="text-xs text-gray-500 mt-1">
                Usa el email con el que fuiste registrado
              </p>
            </div>

            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {message && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  {message}
                </AlertDescription>
              </Alert>
            )}

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verificando...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  Acceder
                </>
              )}
            </Button>
          </form>

          {/* Información adicional */}
          <div className="text-center text-xs text-gray-500 space-y-2">
            <p>
              <strong>¿No puedes acceder?</strong>
            </p>
            <ul className="text-left space-y-1">
              <li>• Verifica que hayas recibido el email de invitación</li>
              <li>• Haz clic en "ACEPTAR" en el email primero</li>
              <li>• Usa el mismo email con el que fuiste registrado</li>
              <li>• Contacta al administrador si continúas con problemas</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthPage;
