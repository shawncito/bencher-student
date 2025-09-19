import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext, useState } from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import TopText from '@/components/ui/BodyHome/TopText';
import CardImage from '@/components/ui/BodyHome/CardImage';
import SleepBox from '@/components/ui/BodyHome/SleepBox';
import PassButton from '@/components/ui/BodyHome/PassButton';
import { format } from 'date-fns';
const BodyTop = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { state } = useContext(store);
    const { passStudent } = state.ui;
    const permit_states = state.ui.permit_states;
    const SpecialPasses = passStudent.filter((pass) => pass.type === 'special');
    const FilteredPassByTime = SpecialPasses.sort((a, b) => new Date(b.requested_timestamp).getTime() - new Date(a.requested_timestamp).getTime());
    const NewPass = FilteredPassByTime[0];
    // Validar si permit_states y created_at tienen valores válidos
    let hora_permit_states = '';
    let hora = 0;
    if (permit_states && permit_states.created_at) {
        try {
            hora_permit_states = format(new Date(permit_states.created_at), 'HH');
            hora = new Date().getHours() - parseInt(hora_permit_states);
        }
        catch (error) {
            console.error('Error formateando la fecha:', error);
        }
    }
    const Sleep = state.ui.showSleep;
    const card_images = [
        'images/main.png',
        'images/approvedPass.png',
        'images/nightRequest.png',
    ];
    const handleCloseSleepBox = () => {
        setIsOpen(!isOpen);
    };
    return (_jsxs("div", { className: cn('mt-4 ml-8 mr-8 font-ibm-plex-mono'), children: [NewPass?.status === 'in_review' && NewPass?.type === 'special' || NewPass?.status === 'active' && NewPass?.type === 'special' || NewPass?.status === 'admin_review' && NewPass?.type === 'special' || NewPass?.status === 'superadmin_review' && NewPass?.type === 'special' ? _jsx(PassButton, {}) : null, _jsxs("div", { className: 'flex', children: [permit_states?.state === 'blocked' ? (_jsxs("div", { className: "mb-2 flex flex-col items-center justify-center font-bold bg-gray-800 text-white p-4 rounded-md space-y-2", children: [_jsxs("div", { className: "text-md", children: ["Hace ", hora, " horas"] }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("span", { children: "\u26A0\uFE0F" }), _jsx("span", { className: "text-center", children: "SOLO SE PUEDEN SOLICITAR PERMISOS ESPECIALES" })] })] })) : _jsx(TopText, {}), Sleep && (_jsx("div", { onClick: handleCloseSleepBox, className: cn('ml-24 flex items-center font-bold text-black text-center'), children: "Zzz..." })), isOpen && _jsx(SleepBox, {})] }), _jsx(CardImage, { card_images: card_images }), children] }));
};
export default BodyTop;
