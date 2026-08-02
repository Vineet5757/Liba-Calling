import * as React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

export default function AppTheme({ children, mode = 'light' }) {
  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  );
}
