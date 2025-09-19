import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardFooter, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useDeletePass } from '@/hooks/passHooks';
import extractPassInfo from '@/lib/extractPassInfo';
import { store } from '@/store'; // Import the store to access global state
const CardPass = ({ pass, children }) => {
    const { toast } = useToast();
    const passDates = extractPassInfo(pass);
    const navigate = useNavigate();
    const { deletePass } = useDeletePass();
    const [deleted, setDeleted] = React.useState(false);
    let status = '';
    // Access the global state
    const { state } = useContext(store);
    const { showSpecialOnly } = state.user; // Access the new student state
    // Determine if today is the weekend
    const handleToast = () => {
        toast({
            title: "Permiso eliminado",
            description: "Procesando",
            variant: "warning",
        });
    };
    useEffect(() => {
        if (deleted) {
            navigate(`/`);
        }
    }, [deleted]);
    const bgColor = (() => {
        switch (pass.status) {
            case 'approved':
                status = 'APROBADO';
                return 'bg-whiteGreen';
            case 'in_review':
                status = 'EN REVISIÓN';
                return 'bg-yellow-300';
            case 'denied':
                status = 'DENEGADO';
                return 'bg-red-300';
            case 'exit_denied':
                status = 'DENEGADO EN SALIDA';
                return 'bg-red-300';
            case 'completed':
                status = 'COMPLETADO';
                return 'bg-cyan-300';
            case 'completed_late':
                status = 'COMPLETADO TARDE';
                return 'bg-orange-300';
            case 'withdrawn':
                status = 'RETIRADO';
                return 'bg-red-300';
            case 'active':
                status = 'ACTIVO';
                return 'bg-blue-300';
            case 'admin_review':
                status = 'EN REVISIÓN';
                return 'bg-teal-400';
            case 'superadmin_review':
                status = 'EN REVISIÓN';
                return 'bg-teal-400';
            default:
                return 'bg-defaultColor';
        }
    })();
    let resolved_by = '';
    switch (pass.resolved_by) {
        case 'automatic':
            resolved_by = 'Automático';
            break;
        case 'student':
            resolved_by = 'Estudiante';
            break;
        case 'admin':
            resolved_by = 'Preceptor';
            break;
    }
    return (_jsxs("div", { className: cn('mr-8 ml-8'), children: [_jsxs(Card, { className: cn('bg-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]', showSpecialOnly ? 'red-filter' : ''), children: [_jsxs(CardHeader, { className: 'font-ibm-plex-mono', children: [_jsx(CardTitle, { className: 'flex justify-center mb-8', children: pass.type === 'special' ? "Permiso Especial" : "Permiso" }), _jsx("div", { className: `text-sm mb-8 mr-4 ml-4 flex flex-col items-center ${bgColor}`, children: _jsx(CardTitle, { className: 'text-xl font-black', children: showSpecialOnly ? '🚫 SE HAN DESHABILITADO LOS PERMISOS CON EXCEPCIÓN DE LOS ESPECIALES' : status }) })] }), _jsxs(CardContent, { className: 'flex flex-col items-center ml-4 mr-4 font-ibm-plex-mono', children: [_jsxs("div", { className: 'flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black', children: [_jsx("div", { children: "Creado en" }), _jsxs("div", { className: 'flex flex-col items-end text-base font-bold', children: [_jsx("div", { children: passDates.date }), _jsx("div", { children: passDates.exitHour })] })] }), _jsxs("div", { className: 'flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black', children: [_jsx("div", { children: "Aprobado por" }), _jsx("div", { className: 'flex flex-row items-end font-bold', children: _jsx("div", { children: resolved_by }) })] }), _jsxs("div", { className: 'flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black', children: [_jsx("div", { children: "Aprobado en" }), _jsxs("div", { className: 'flex flex-col items-end font-bold', children: [_jsx("div", { children: passDates.date }), _jsx("div", { children: passDates.entryHour })] })] }), _jsxs("div", { className: 'flex flex-col w-full pb-2 mb-2 border-b-2 border-black', children: [_jsx("div", { children: "Raz\u00F3n del permiso" }), _jsx("div", { className: 'font-bold break-words whitespace-pre-wrap', children: _jsx("div", { children: pass.reason }) })] })] }), _jsx(CardFooter, { children: _jsx(Button, { onClick: () => {
                                handleToast();
                                deletePass(pass.id);
                                setDeleted(true);
                            }, className: 'bg-white w-full font-ibm-plex-mono font-bold shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]', children: "Eliminar" }) })] }), children] }));
};
export default CardPass;
