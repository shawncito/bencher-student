import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext, useEffect } from 'react';
import TextHeader from '../../ui/HeaderHome/TextHeader';
import HeaderWrapper from './HeaderWrapper';
import OutlineButton from '@/components/ui/HeaderHome/OutlineButton';
import { useSignOut } from '@/hooks/authHooks';
import useLocalStorage from '@/hooks/useLocalStorage';
import { store } from '@/store';
const HeaderHome = ({ children }) => {
    const { state } = useContext(store);
    const showSettings = state.ui.showSettings;
    const { signOut, signOutStatus } = useSignOut();
    const [localStorageUser] = useLocalStorage('sb-xnpkzkrhotpcyaddxxoe-auth-token', null);
    const handleMonitorMode = () => {
        window.location.href = `${import.meta.env.VITE_BENCHER_APP_URL}?session=monitor&refresh_token=${state.user.sessionUser.refresh_token}`;
    };
    const handleSignOut = () => {
        signOut();
    };
    useEffect(() => {
        if (signOutStatus === 'success') {
            window.location.href = `${import.meta.env.VITE_BENCHER_APP_URL}?session=logout&refresh_token=${state.user.sessionUser}`;
        }
    }, [signOutStatus, localStorageUser, state]);
    return (_jsxs("div", { className: 'flex flex-col', children: [_jsx(TextHeader, {}), _jsx(HeaderWrapper, {}), _jsx("div", { className: '', children: showSettings && (_jsxs("div", { className: 'flex flex-wrap justify-end w-full py-16 border-black border-y-2 bg-pattern-graph gap-7', children: [state.user.sessionUser.user.user_metadata.role === 'monitor' && (_jsx(OutlineButton, { onClick: handleMonitorMode, children: "Modo Monitor" })), _jsx(OutlineButton, { onClick: handleSignOut, disabled: signOutStatus === 'sending', children: "Cerrar Sesi\u00F3n" })] })) }), children] }));
};
export default HeaderHome;
