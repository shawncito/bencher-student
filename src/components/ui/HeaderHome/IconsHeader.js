import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '@/lib/utils';
const IconsHeader = ({ children, className, onClick, image }) => {
    return (_jsxs("div", { className: cn('mt-1 mb-1 default-styles flex items-center justify-center', className), onClick: onClick, children: [_jsx("button", { className: cn("w-8 h-8 rounded-full bg-gray-200 flex justify-center items-center"), children: image && _jsx("img", { src: image, alt: "QR", className: "w-5 h-5 object-cover" }) }), children] }));
};
export default IconsHeader;
