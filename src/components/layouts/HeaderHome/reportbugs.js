import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, TextField, Snackbar, Alert, CircularProgress, } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import useSubmitBugReport from '@/hooks/useSubmitBugReport';
const BugReport = () => {
    const [open, setOpen] = useState(false);
    const [description, setDescription] = useState('');
    const { submitBugReport, error, isLoading } = useSubmitBugReport();
    const [successAlertOpen, setSuccessAlertOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setDescription('');
    };
    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    };
    const handleSubmit = async () => {
        if (!description.trim()) {
            alert('Please enter a description of the issue.');
            return;
        }
        const result = await submitBugReport(description);
        if (result.success) {
            setDescription('');
            handleClose();
            setSuccessAlertOpen(true);
        }
        else {
            alert(`Error: ${result.error}`);
        }
    };
    const handleAlertClose = () => setSuccessAlertOpen(false);
    return (_jsxs(_Fragment, { children: [_jsx(IconButton, { sx: {
                    backgroundColor: '#ff8a80',
                    color: 'black',
                    border: '2px solid black',
                    boxShadow: '5px 5px 0px 0px rgba(0, 0, 0, 1)',
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    '&:hover': {
                        backgroundColor: '#ff8a80',
                        boxShadow: '3px 3px 0px 0px rgba(0, 0, 0, 1)',
                    },
                }, onClick: handleOpen, "aria-label": "open bug report modal", children: _jsx(WarningIcon, {}) }), _jsx(Snackbar, { open: successAlertOpen, autoHideDuration: 6000, onClose: handleAlertClose, children: _jsx(Alert, { onClose: handleAlertClose, severity: "success", sx: { width: '100%' }, children: "The bug report has been submitted successfully. Thank you for your help!" }) }), _jsxs(Dialog, { open: open, onClose: handleClose, "aria-labelledby": "bug-report-dialog", PaperProps: {
                    style: {
                        width: '500px',
                        padding: '20px',
                    },
                }, children: [_jsx(DialogTitle, { children: "Reportar Bug" }), _jsxs(DialogContent, { children: [_jsx(TextField, { label: "Describa el bug que encontr\u00F3.", multiline: true, rows: 4, variant: "outlined", fullWidth: true, value: description, onChange: handleDescriptionChange, sx: { mt: 2 } }), error && (_jsx(Typography, { color: "error", sx: { mt: 1 }, children: error }))] }), _jsxs(DialogActions, { children: [_jsx(Button, { onClick: handleClose, color: "error", disabled: isLoading, children: "Cancelar" }), _jsx(Button, { onClick: handleSubmit, color: "primary", disabled: isLoading || !description.trim(), startIcon: isLoading ? _jsx(CircularProgress, { size: 16 }) : null, children: isLoading ? 'Entregando...' : 'Entregar' })] })] })] }));
};
export default BugReport;
