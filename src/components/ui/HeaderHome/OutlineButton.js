import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '@/lib/utils';
import { Button } from '../button';
const OutlineButton = ({ children, onClick, disabled }) => {
    return (_jsx("div", { className: cn(' flex mr-8 justify-end rounded-xl '), children: _jsx(Button, { onClick: onClick, className: 'px-1 bg-white text-xs w-26 h-8 uppercase', variant: "noShadow", size: 'lg', disabled: disabled, children: children }) }));
};
export default OutlineButton;
