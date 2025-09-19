import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState, useContext } from 'react';
import HeaderHome from '@/components/layouts/HeaderHome/HeaderHome';
import BackButton from './BackButton';
import CardPass from './CardPass';
import { store } from '@/store';
const ViewPass = () => {
    const { state } = useContext(store);
    const { passStudent } = state.ui;
    const [pass, setPass] = useState(null);
    const pathParts = location.pathname.split('/');
    const passId = pathParts[2];
    useEffect(() => {
        if (passStudent && passStudent.length > 0) { // Verificar que passStudent no sea undefined ni esté vacío
            const foundPass = passStudent.find((pass) => pass.id === passId);
            setPass(foundPass);
        }
    }, [passStudent, passId]);
    if (!pass) {
        return _jsx("div", { children: "Pass not found" }); // Manejar el caso en que no se encuentre el pass
    }
    return (_jsxs("div", { children: [_jsx(HeaderHome, {}), _jsx(BackButton, { image: "/images/arrow.png" }), _jsx(CardPass, { pass: pass })] }));
};
export default ViewPass;
