import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '@/lib/utils';
import IconsWrapper from './IconsWrapper';
import ImageHeader from '../../ui/HeaderHome/ImageHeader';
import BugReport from './reportbugs';
const HeaderWrapper = ({ children }) => {
    return (_jsxs("div", { className: cn('flex flex-row items-center justify-center mb-4'), children: [_jsx(BugReport, {}), _jsx(ImageHeader, {}), _jsx(IconsWrapper, {}), children] }));
};
export default HeaderWrapper;
