import { jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useContext, useEffect } from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';
const TopText = ({ children }) => {
    const [filterClass, setFilterClass] = useState('');
    const { state } = useContext(store);
    const ShowSleep = state.ui.showSleep;
    useEffect(() => {
        if (ShowSleep === true) {
            setFilterClass('text-gray-400');
        }
        else {
            setFilterClass('');
        }
    }, [ShowSleep]);
    return (_jsxs("div", { className: cn('w-41 h-10 text-base font-ibm-plex-mono break-words whitespace-normal', filterClass), children: [children, "SOLICITAR PERMISO"] }));
};
export default TopText;
