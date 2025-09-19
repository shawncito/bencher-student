import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
const ImageHeader = ({ children }) => {
    const navigate = useNavigate();
    const { state } = useContext(store);
    const imagen_perfil = state.user.student.image;
    const handleRoute = () => {
        navigate(`/profile`);
    };
    return (_jsxs("div", { className: cn('mt-1 mr-51 mb-1'), children: [_jsx(Avatar, { className: "w-10 h-10 rounded-full", children: _jsx(AvatarImage, { onClick: handleRoute, src: imagen_perfil, alt: "header", className: "object-cover w-full h-full rounded-full" }) }), children] }));
};
export default ImageHeader;
