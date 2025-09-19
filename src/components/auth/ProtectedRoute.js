import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/userHooks';
import LoadingOverlay from '@/components/ui/LoadingOverlay';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import useLocalStorage from '@/hooks/useLocalStorage';
const ProtectedRoute = () => {
    const [localStorageUser] = useLocalStorage('sb-xnpkzkrhotpcyaddxxoe-auth-token', null);
    const localStorageUserId = localStorageUser?.user?.id;
    const { passes, status } = useUser(localStorageUserId);
    const location = useLocation();
    const [isValidRoute, setIsValidRoute] = useState(null);
    useEffect(() => {
        const validateRoute = () => {
            const pathParts = location.pathname.split('/');
            if (location.pathname === '/' || location.pathname === '/profile') {
                setIsValidRoute(true);
                return;
            }
            if (pathParts[1] === 'pass' && pathParts.length === 3) {
                const passId = pathParts[2];
                if (status === 'loading') {
                    setIsValidRoute(null);
                }
                else {
                    setIsValidRoute(passes?.some(pass => pass.id === passId) ?? false);
                }
            }
            else {
                setIsValidRoute(false);
            }
        };
        validateRoute();
    }, [location.pathname, passes, status]);
    if (!localStorageUser) {
        return _jsx(Navigate, { to: "/", replace: true });
    }
    if (status === 'loading' || isValidRoute === null) {
        return _jsx(LoadingOverlay, {});
    }
    if (isValidRoute) {
        return _jsx(Outlet, {});
    }
    return _jsx(Navigate, { to: "/404", replace: true });
};
export default ProtectedRoute;
