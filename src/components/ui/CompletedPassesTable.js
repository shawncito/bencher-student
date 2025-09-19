import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import extractPassInfo from '@/lib/extractPassInfo';
const CompletedPassesTable = () => {
    const navigate = useNavigate();
    const { state } = useContext(store);
    const passStudent = state.ui.passStudent;
    const filteredPasses = passStudent.filter((pass) => pass.status === 'approved');
    const parsedPassData = filteredPasses.map((pass) => extractPassInfo(pass));
    const handleRoute = (id) => {
        navigate(`/pass/${id}`);
    };
    return (_jsx("div", { className: "w-full shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border-2 border-black", children: _jsxs("table", { className: "w-full table-fixed", children: [_jsx("thead", { children: _jsxs("tr", { className: "bg-[#99A9FF] border-b-2 border-black text-black font-black", children: [_jsx("th", { className: "px-4 py-2", children: "Fecha" }), _jsx("th", { className: "px-4 py-2", children: "Salida" }), _jsx("th", { className: "px-4 py-2", children: "Entrada" }), _jsx("th", { className: "px-4 py-2", children: "Tipo" })] }) }), _jsx("tbody", { children: parsedPassData.map((pass) => (_jsxs("tr", { className: "bg-[#99A9FF] border-b-2 border-black text-black", onClick: () => handleRoute(pass.id), children: [_jsx("td", { className: "px-4 py-2", children: pass.date }), _jsx("td", { className: "px-4 py-2", children: pass.exitHour }), _jsx("td", { className: "px-4 py-2", children: pass.entryHour }), _jsx("td", { className: "px-4 py-2", children: pass.type })] }, pass.id))) })] }) }));
};
export default CompletedPassesTable;
