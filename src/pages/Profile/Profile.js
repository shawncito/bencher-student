import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback, useMemo } from 'react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogPortal, DialogOverlay, DialogContent, DialogDescription, DialogFooter, DialogClose, } from '@/components/ui/dialog';
import { useGetRoomByStudentId } from '@/hooks/roomHooks';
import { calculateAge } from '@/lib/utils';
const Profile = () => {
    const { state } = useContext(store);
    const [colorIndex, setColorIndex] = useState(0);
    const [showDialog, setShowDialog] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    const { student, sessionUser } = state.user;
    const { room } = useGetRoomByStudentId(student.room_id);
    const navigate = useNavigate();
    const handleGoBack = () => {
        navigate(`/`);
    };
    const residenceMap = {
        'hogar_de_varones': 'Hogar de Varones',
        'hogar_de_señoritas': 'Hogar de Señoritas'
    };
    const residence = room?.residence ? (residenceMap[room.residence] || '') : '';
    const colors = useMemo(() => ['#ffdd00', '#FF6B6B', '#4ECDC4', '#DDA0DD', '#FFA07A', '#98FB98', '#5D3FD3', '#FF1493'], []);
    const patterns = useMemo(() => [
        'bg-pattern-grid',
        'bg-pattern-stripes',
        'bg-pattern-dots',
        'bg-pattern-checkers',
        'bg-pattern-graph',
        'bg-pattern-dot-grid',
        'bg-pattern-bold-stripes',
        'bg-pattern-zigzag',
        'bg-pattern-triangles',
        'bg-pattern-crosses',
        'bg-pattern-squares',
        'bg-pattern-diamonds',
        'bg-pattern-bricks'
    ], []);
    const randomPattern = useMemo(() => patterns[Math.floor(Math.random() * patterns.length)], [patterns]);
    const handleImageClick = useCallback(() => {
        setIsClicked(true);
        setColorIndex((prevIndex) => {
            if (prevIndex === colors.length - 1) {
                setShowDialog(true);
                return prevIndex;
            }
            return (prevIndex + 1) % colors.length;
        });
    }, [colors]);
    const handleCloseDialog = () => {
        setShowDialog(false);
        setColorIndex(0);
    };
    return (_jsxs("div", { className: "min-h-screen overflow-hidden bg-white", children: [_jsx("div", { className: "relative bg-white border border-black shadow-lg", children: _jsx("div", { className: `absolute top-0 h-[328px] rounded-b-[60px] shadow-[8px_10px_0px_-5px_rgba(0,0,0,1)] -ml-1 transition-colors duration-500 ease-in-out ${randomPattern}`, style: {
                        width: 'calc(100% + 8px)',
                        backgroundColor: colors[colorIndex],
                        backgroundBlendMode: 'overlay'
                    } }) }), _jsx("div", { className: "relative z-10 p-7", children: _jsxs("div", { className: "flex flex-col gap-20", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex flex-col gap-3", children: [_jsx("h1", { className: "text-3xl font-normal font-righteous", children: "STAMP" }), _jsx("button", { className: "relative flex items-center justify-center bg-white border rounded-full w-8 h-8 shadow-[2px_2px_0px_-1px_rgba(0,0,0,1)]", onClick: handleGoBack, children: _jsx("svg", { className: "w-10 h-10 text-black", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M15 19l-7-7 7-7" }) }) })] }), _jsxs("div", { className: "flex flex-col items-center gap-4", children: [_jsx("div", { className: "overflow-hidden bg-white rounded-full w-20 h-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: _jsx(Avatar, { className: "w-full h-full rounded-full", children: _jsx(AvatarImage, { src: student.image, alt: "Profile", className: "object-cover w-full h-full" }) }) }), _jsxs("h2", { className: "text-xl font-bold font-ibm-plex-mono", children: [student.first_name, "\u00A0", student.last_name] }), _jsx("p", { className: "text-lg font-light font-dm-sans", children: residence })] })] }), _jsxs("div", { children: [_jsxs("div", { className: "flex flex-col gap-8 text-center", children: [_jsxs("div", { className: "flex w-full justify-evenly", children: [_jsxs("div", { className: "flex flex-col items-center justify-end w-1/3", children: [_jsx("span", { className: "text-sm font-light leading-6 text-center font-dm-sans", children: "Cuarto" }), _jsx("span", { className: "text-2xl font-bold text-center font-dm-sans", children: room?.room_number })] }), _jsxs("div", { className: "flex flex-col items-center justify-end w-1/3", children: [_jsx("span", { className: "text-sm font-light leading-6 text-center font-dm-sans", children: "Exento Cultos" }), _jsx("span", { className: "text-2xl font-bold text-center font-dm-sans", children: student?.is_exempt ? 'Si' : 'No' })] }), _jsxs("div", { className: "flex flex-col items-center justify-end w-1/3", children: [_jsx("span", { className: "text-sm font-light leading-6 text-center font-dm-sans", children: "Aprobacion Autom\u00E1tica" }), _jsx("span", { className: "text-2xl font-bold text-center font-dm-sans", children: student?.can_request_pass ? 'Si' : 'No' })] })] }), _jsxs("div", { className: "w-full", children: [_jsx("h3", { className: "text-xs font-normal text-left font-ibm-plex-mono", children: "INFORMACI\u00D3N PERSONAL" }), _jsx("table", { className: "w-full border-collapse table-fixed font-ibm-plex-mono", children: _jsxs("tbody", { children: [_jsxs("tr", { className: "border-b border-black", children: [_jsx("td", { className: "py-4 text-sm font-normal text-left", children: "email" }), _jsx("td", { className: "py-4 text-sm font-bold text-right break-words", children: sessionUser?.user?.email })] }), _jsxs("tr", { className: "border-b border-black", children: [_jsx("td", { className: "py-4 text-sm font-normal text-left", children: "tel\u00E9fono" }), _jsxs("td", { className: "py-4 text-sm font-bold text-right break-words", children: ["+", student?.phone_number] })] }), _jsxs("tr", { className: "border-b border-black", children: [_jsxs("td", { className: "py-4 text-sm font-normal text-left", children: ["fecha de", _jsx("br", {}), "nacimiento"] }), _jsxs("td", { className: "py-4 text-sm font-bold text-right break-words", children: [student?.birth_date, _jsx("br", {}), _jsxs("span", { className: "text-xs text-gray-500", children: ["(", student.birth_date ? calculateAge(student?.birth_date) : '', ")"] })] })] })] }) })] }), _jsx("div", { children: _jsxs("div", { className: "flex flex-col items-center justify-center", children: [_jsx("div", { className: "flex items-center", children: _jsx("h3", { className: "text-xs font-normal uppercase font-ibm-plex-mono", children: "IFL" }) }), _jsx("div", { onClick: handleImageClick, className: `cursor-pointer p-2 rounded-full transition-all duration-500 ease-in-out ${isClicked ? 'shadow-md' : ''}`, style: {
                                                            backgroundColor: isClicked ? colors[colorIndex] : 'white',
                                                        }, children: _jsx("img", { src: "ifl_logo_light.png", alt: "ISC Functional Lab Logo", className: "w-28 h-28" }) })] }) })] }), _jsx(Dialog, { open: showDialog, onOpenChange: handleCloseDialog, children: _jsxs(DialogPortal, { children: [_jsx(DialogOverlay, { className: "fixed inset-0 bg-black opacity-50" }), _jsxs(DialogContent, { className: "fixed p-6 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg top-1/2 left-1/2", children: [_jsx(DialogDescription, { children: _jsxs("div", { className: "flex justify-center w-full gap-4 mx-auto font-dm-sans", children: [_jsxs("div", { className: 'flex flex-col items-center', children: [_jsx("img", { src: "ifl_logo_light.png", alt: "ISC Functional Lab Logo", className: "w-28 h-28" }), _jsxs("div", { className: "text-center", children: [_jsx("div", { children: "Estructura de Datos" }), _jsx("div", { children: "ISC 2025" })] })] }), _jsxs("div", { className: "font-ibm-plex-mono", children: [_jsx("h3", { className: 'text-lg', children: "Nuestros links" }), _jsxs("ul", { className: 'list-disc', children: [_jsx("li", { children: _jsx("a", { href: "https://github.com/JexonMG", target: "_blank", rel: "noopener noreferrer", className: "mr-2 text-blue-500 hover:underline", children: "Jexon" }) }), _jsx("li", { children: _jsx("a", { href: "https://github.com/valeriaysl", target: "_blank", rel: "noopener noreferrer", className: "text-blue-500 hover:underline", children: "Valeria" }) })] })] })] }) }), _jsx(DialogFooter, { className: 'flex flex-row items-center justify-center gap-8', children: _jsx(DialogClose, { asChild: true, children: _jsx(Button, { className: 'font-bold bg-secondary font-ibm-plex-mono', onClick: handleCloseDialog, children: "Cerrar" }) }) })] })] }) })] })] }) })] }));
};
export default Profile;
