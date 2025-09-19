import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import HeaderHome from '@/components/layouts/HeaderHome/HeaderHome';
import BodyHome from '@/components/layouts/BodyHome/BodyHome';
import { Toaster } from '@/components/ui/toaster';
import useFetchPermitStates from '@/hooks/getPermit_States';
const Home = ({ children }) => {
    useFetchPermitStates('hogar_de_varones');
    return (_jsxs("div", { className: 'flex-col gap-4 bg-white', children: [_jsx(Toaster, {}), _jsx(HeaderHome, {}), _jsx(BodyHome, {}), children] }));
};
export default Home;
