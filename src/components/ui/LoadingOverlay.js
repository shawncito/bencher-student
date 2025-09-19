import { jsx as _jsx } from "react/jsx-runtime";
const LoadingOverlay = () => {
    return (_jsx("div", { className: "fixed inset-0 flex items-center justify-center bg-[#ffdd00] bg-opacity-85 z-[9999]", children: _jsx("div", { className: "text-6xl animate-pulse font-righteous", children: "STAMP" }) }));
};
export default LoadingOverlay;
