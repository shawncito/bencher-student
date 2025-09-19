import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
const BackButton = ({ image }) => {
    const navigate = useNavigate();
    const handleReturn = () => {
        navigate('/');
    };
    return (_jsxs("div", { onClick: handleReturn, className: "flex items-center mt-4 mb-4 ml-8 mr-8 default-styles", children: [_jsx("button", { className: "flex items-center justify-start w-8 h-8 rounded-full", children: image && _jsx("img", { src: image, alt: "back arrow", className: "object-cover w-5 h-5" }) }), _jsx("div", { className: 'text-base font-ibm-plex-mono', children: "volver" })] }));
};
export default BackButton;
