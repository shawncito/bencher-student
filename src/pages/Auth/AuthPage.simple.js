import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const AuthPageSimple = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form submitted:', { isLogin, email, password, fullName });
    };
    return (_jsx("div", { style: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }, children: _jsxs("div", { style: { maxWidth: '400px', width: '100%', background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '2rem' }, children: [_jsx("h1", { style: { textAlign: 'center', marginBottom: '2rem' }, children: isLogin ? 'Iniciar Sesión' : 'Crear Cuenta' }), _jsxs("form", { onSubmit: handleSubmit, style: { display: 'flex', flexDirection: 'column', gap: '1rem' }, children: [!isLogin && (_jsxs("div", { children: [_jsx("label", { children: "Nombre Completo:" }), _jsx("input", { type: "text", value: fullName, onChange: (e) => setFullName(e.target.value), required: !isLogin, style: { width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' } })] })), _jsxs("div", { children: [_jsx("label", { children: "Email:" }), _jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, style: { width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' } })] }), _jsxs("div", { children: [_jsx("label", { children: "Contrase\u00F1a:" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, style: { width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' } })] }), _jsx("button", { type: "submit", style: { padding: '0.75rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }, children: isLogin ? 'Iniciar Sesión' : 'Crear Cuenta' })] }), _jsx("div", { style: { textAlign: 'center', marginTop: '1rem' }, children: _jsx("button", { onClick: () => setIsLogin(!isLogin), style: { background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer' }, children: isLogin ? 'Crear una cuenta' : 'Iniciar sesión' }) })] }) }));
};
export default AuthPageSimple;
