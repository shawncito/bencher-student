import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext, useRef } from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import { Dialog, DialogPortal, DialogOverlay, DialogContent, DialogDescription, DialogFooter, DialogClose, } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';
const AlertQR = ({ children, show, onClose }) => {
    const { state } = useContext(store);
    const student = state.user.student;
    const qrCodeRef = useRef(null);
    const handleDownload = async () => {
        if (qrCodeRef.current) {
            const canvas = await html2canvas(qrCodeRef.current);
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = 'qr_code.png';
            link.click();
        }
    };
    return (_jsxs("div", { className: cn(''), children: [_jsx(Dialog, { open: show, onOpenChange: onClose, children: _jsxs(DialogPortal, { children: [_jsx(DialogOverlay, { className: "fixed inset-0 bg-black opacity-50" }), _jsxs(DialogContent, { className: "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-md shadow-lg", children: [_jsx(DialogDescription, { children: _jsx("div", { ref: qrCodeRef, className: "mx-auto flex justify-center", children: _jsx(QRCode, { value: String(student.id), size: 200 }) }) }), _jsxs(DialogFooter, { className: 'flex flex-row justify-center items-center gap-8', children: [_jsx(Button, { className: 'bg-white font-ibm-plex-mono font-bold', onClick: handleDownload, children: "Descargar" }), _jsx(DialogClose, { asChild: true, children: _jsx(Button, { className: 'bg-secondary font-ibm-plex-mono font-bold', onClick: onClose, children: "Cerrar" }) })] })] })] }) }), children] }));
};
export default AlertQR;
