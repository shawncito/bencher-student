import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext } from 'react';
import { store } from '@/store';
import BodyTop from './BodyTop';
import { PersonalButton, RoomButton, SmallButton, SmallButtonRoom } from '@/components/ui/CustomButtons';
import CompletedPassesTable from '@/components/ui/CompletedPassesTable';
const BodyHome = ({ children }) => {
    const { state } = useContext(store);
    const { student } = state.user;
    const { attendanceRate } = state.worship;
    return (_jsxs("div", { className: 'pb-20 font-ibm-plex-mono', children: [_jsx(BodyTop, {}), children, _jsx("div", { className: 'mt-12 mb-12 bg-dot-pattern bg-[length:50px_50px] pt-4 pb-4', children: _jsxs("div", { className: "ml-8 mr-8 text-black bg-white-900", children: [_jsx("h2", { className: "mb-4 text-2xl font-bold", children: "Esta semana" }), _jsxs("div", { className: "mb-8", children: [_jsx("h3", { className: "mb-2 text-lg font-semibold", children: "Personal" }), _jsxs("div", { className: "flex gap-16", children: [_jsx(PersonalButton, { data: attendanceRate }), _jsx(SmallButton, { data: attendanceRate, student: student })] })] }), _jsxs("div", { className: "mb-8", children: [_jsx("h3", { className: "mb-2 text-lg font-semibold", children: "Nivel de Confianza" }), _jsxs("div", { className: "flex gap-16", children: [_jsx(RoomButton, { student: student }), _jsx(SmallButtonRoom, {})] })] })] }) }), _jsxs("div", { className: "ml-8 mr-8", children: [_jsx("h3", { className: "mb-2 text-lg font-semibold", children: "Permisos Anteriores" }), _jsx(CompletedPassesTable, {})] })] }));
};
export default BodyHome;
