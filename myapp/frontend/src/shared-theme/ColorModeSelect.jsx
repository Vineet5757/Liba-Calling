import * as React from 'react';
import Button from '@mui/material/Button';

export default function ColorModeSelect(props) {
  return (
    <Button variant="text" size="small" {...props}>
      Theme
    </Button>
  );
}
