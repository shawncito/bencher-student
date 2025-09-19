import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useContext } from 'react';
import { cn } from '@/lib/utils';
import IconsHeader from '../../ui/HeaderHome/IconsHeader';
import AlertQR from '@/components/ui/BodyHome/AlertQR';
import { store } from '@/store';
const IconsWrapper = ({ children }) => {
    const { state, dispatch } = useContext(store);
    const showSettings = state.ui.showSettings;
    const [showQR, setShowQR] = useState(false);
    const handleQR = () => {
        setShowQR(!showQR);
    };
    const handleCloseQR = () => {
        setShowQR(false);
    };
    const handleShowSettings = () => {
        dispatch({ type: 'SET_SHOWSETTINGS', payload: !showSettings });
    };
    return (_jsxs("div", { className: cn('flex flex-row mt-1 mb-1'), children: [_jsx(IconsHeader, { className: "mr-4", onClick: handleQR, image: '/images/qr.png' }), _jsx(IconsHeader, { image: '/images/settings.png', onClick: handleShowSettings }), showQR && _jsx(AlertQR, { show: showQR, onClose: handleCloseQR }), children] }));
};
export default IconsWrapper;
