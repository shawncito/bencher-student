import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
const NotFoundPage = () => {
    const navigate = useNavigate();
    return (_jsx("div", { className: "max-h-screen px-20", children: _jsxs("div", { className: "flex flex-col justify-center align-middle font-ibm-plex-mono", children: [_jsx("h1", { children: "Error 404" }), _jsx("p", { children: "La p\u00E1gina que est\u00E1s buscando no existe." }), _jsx(Button, { className: 'mt-4', onClick: () => navigate('/'), children: "Volver" })] }) }));
};
export default NotFoundPage;
