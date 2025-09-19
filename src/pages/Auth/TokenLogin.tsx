import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Check, X, UserCheck } from 'lucide-react';

interface TokenVerificationResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
    uni_id?: string;
    is_new_student?: boolean;
  };
  session_token?: string;
  access_token?: string;
  welcome_message?: string;
  next_steps?: string[];
  error?: string;
}

const TokenLogin: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<TokenVerificationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const token = searchParams.get('token');
  const isWelcome = searchParams.get('welcome') === 'true';

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setError('Token no proporcionado en la URL');
        setLoading(false);
        return;
      }

      try {
        console.log('🎟️ Verificando token:', token.substring(0, 8) + '...');
        
        const response = await fetch('/api/auth/verify-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token }),
        });

        const data: TokenVerificationResponse = await response.json();

        if (!response.ok) {
          throw new Error(data.error || `Error HTTP ${response.status}`);
        }

        if (data.success && data.session_token) {
          // Guardar tokens en localStorage
          const authData = {
            user: data.user,
            session: data.session_token,
            access_token: data.access_token,
            authenticated: true,
            login_method: 'token',
            login_time: new Date().toISOString(),
          };
          
          localStorage.setItem('sb-auth-token', JSON.stringify(authData));
          console.log('✅ Token verificado exitosamente, usuario autenticado');
          
          setResult(data);
          
          // Redirigir automáticamente después de 3 segundos
          setTimeout(() => {
            navigate('/', { replace: true });
          }, 3000);
        } else {
          throw new Error(data.message || 'Error en la verificación del token');
        }
      } catch (err: any) {
        console.error('❌ Error verificando token:', err);
        setError(err.message || 'Error desconocido al verificar el token');
        setResult(null);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [token, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="flex items-center justify-center gap-2 text-blue-600">
              <Loader2 className="h-6 w-6 animate-spin" />
              Verificando acceso...
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">
              Validando tu token de acceso único...
            </p>
            <div className="flex justify-center">
              <div className="animate-pulse bg-blue-200 h-2 w-64 rounded-full"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !result?.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-red-200">
          <CardHeader className="text-center pb-2">
            <CardTitle className="flex items-center justify-center gap-2 text-red-600">
              <X className="h-6 w-6" />
              Error de Acceso
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="border-red-200 bg-red-50">
              <AlertDescription className="text-red-800">
                {error || 'Token inválido o expirado'}
              </AlertDescription>
            </Alert>
            
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Posibles causas:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>El enlace ha expirado (válido por 7 días)</li>
                <li>El token ya fue utilizado anteriormente</li>
                <li>El enlace está incompleto o dañado</li>
              </ul>
            </div>

            <div className="pt-4">
              <Button 
                onClick={() => window.location.href = '/'}
                className="w-full"
                variant="outline"
              >
                Ir al inicio
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Éxito
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-green-200">
        <CardHeader className="text-center pb-4">
          <CardTitle className="flex items-center justify-center gap-2 text-green-600 text-2xl">
            <UserCheck className="h-8 w-8" />
            ¡Bienvenido!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Mensaje de bienvenida personalizado */}
          <Alert className="border-green-200 bg-green-50">
            <Check className="h-4 w-4" />
            <AlertDescription className="text-green-800 font-medium">
              {result.welcome_message || `¡Hola ${result.user?.first_name}! Tu cuenta ha sido activada exitosamente.`}
            </AlertDescription>
          </Alert>

          {/* Información del usuario */}
          {result.user && (
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-gray-800 mb-3">Información de tu cuenta:</h3>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div><span className="font-medium">Nombre:</span> {result.user.first_name} {result.user.last_name}</div>
                <div><span className="font-medium">Email:</span> {result.user.email}</div>
                {result.user.uni_id && (
                  <div><span className="font-medium">ID Universitario:</span> {result.user.uni_id}</div>
                )}
                <div><span className="font-medium">Rol:</span> {result.user.role === 'student' ? 'Estudiante' : result.user.role}</div>
              </div>
            </div>
          )}

          {/* Próximos pasos */}
          {result.next_steps && result.next_steps.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-gray-800">Próximos pasos:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-2">
                {result.next_steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Información adicional para nuevos estudiantes */}
          {result.user?.is_new_student && (
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <h4 className="font-medium text-blue-800 mb-2">¡Eres un nuevo estudiante!</h4>
              <p className="text-sm text-blue-700">
                Te recomendamos completar tu perfil y explorar todas las funciones disponibles 
                en el portal estudiantil.
              </p>
            </div>
          )}

          {/* Botón de continuar con countdown */}
          <div className="pt-4 space-y-3">
            <Button 
              onClick={() => navigate('/', { replace: true })}
              className="w-full bg-green-600 hover:bg-green-700"
              size="lg"
            >
              Continuar al Portal Estudiantil
            </Button>
            <p className="text-xs text-center text-gray-500">
              Serás redirigido automáticamente en 3 segundos...
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TokenLogin;
