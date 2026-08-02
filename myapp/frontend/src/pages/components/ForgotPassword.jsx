import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

export default function ForgotPassword({ open, handleClose }) {
  return (
    <Dialog open={open} onClose={handleClose} aria-labelledby="forgot-password-title">
      <DialogTitle id="forgot-password-title">Reset password</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Enter your email address and we&apos;ll send you a link to reset your password.
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          id="email"
          label="Email Address"
          type="email"
          fullWidth
          variant="outlined"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleClose}>Send</Button>
      </DialogActions>
    </Dialog>
  );
}
