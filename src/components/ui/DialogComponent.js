import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogContent, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
const CustomDialog = ({ isOpen, onClose, children, title, description, closeButtonText = 'Cerrar', additionalButtons, overlayClassName = 'fixed inset-0 bg-black opacity-50', contentClassName = 'fixed p-6 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg top-1/2 left-1/2', footerClassName = 'flex flex-row items-center justify-center gap-8', }) => {
    return (_jsx(Dialog, { open: isOpen, onOpenChange: onClose, children: _jsxs(DialogPortal, { children: [_jsx(DialogOverlay, { className: overlayClassName }), _jsxs(DialogContent, { className: contentClassName, children: [title && _jsx(DialogTitle, { children: title }), _jsxs(DialogDescription, { children: [description, children] }), _jsxs(DialogFooter, { className: footerClassName, children: [additionalButtons, _jsx(DialogClose, { asChild: true, children: _jsx(Button, { className: 'font-bold bg-secondary font-ibm-plex-mono', onClick: onClose, children: closeButtonText }) })] })] })] }) }));
};
export default CustomDialog;
