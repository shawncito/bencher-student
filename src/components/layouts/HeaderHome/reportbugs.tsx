import React, { useState, ChangeEvent } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  TextField,
  Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import useSubmitBugReport from '@/hooks/useSubmitBugReport';

const BugReport: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState<string>('');
  const { submitBugReport, error, isLoading } = useSubmitBugReport();
  const [successAlertOpen, setSuccessAlertOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setDescription(''); 
  };

  const handleDescriptionChange = (e: ChangeEvent<HTMLInputElement>) => {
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
    } else {
      alert(`Error: ${result.error}`);
    }
  };

  const handleAlertClose = () => setSuccessAlertOpen(false);

  return (
    <>
      <IconButton
      sx={{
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
      }}
      onClick={handleOpen}
      aria-label="open bug report modal"
    >
      <WarningIcon />
    </IconButton>


      <Snackbar open={successAlertOpen} autoHideDuration={6000} onClose={handleAlertClose}>
        <Alert onClose={handleAlertClose} severity="success" sx={{ width: '100%' }}>
          The bug report has been submitted successfully. Thank you for your help!
        </Alert>
      </Snackbar>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="bug-report-dialog"
        PaperProps={{
          style: {
            width: '500px', 
            padding: '20px',
          },
        }}
      >
        <DialogTitle>Reportar Bug</DialogTitle>
        <DialogContent>
          <TextField
            label="Describa el bug que encontró."
            multiline
            rows={4}
            variant="outlined"
            fullWidth
            value={description}
            onChange={handleDescriptionChange}
            sx={{ mt: 2 }}
          />
          {error && (
            <Typography color="error" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="error" disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            color="primary"
            disabled={isLoading || !description.trim()}
            startIcon={isLoading ? <CircularProgress size={16} /> : null}
          >
            {isLoading ? 'Entregando...' : 'Entregar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BugReport;
