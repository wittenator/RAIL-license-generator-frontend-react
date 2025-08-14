import { createTheme } from '@mui/material/styles';

// Define the custom theme to match the original design
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#607d8b', // Blue-grey from original
      light: '#8eacbb',
      dark: '#34515e',
      contrastText: '#f5f5f5',
    },
    secondary: {
      main: '#26a69a', // Teal accent from original
      light: '#64d8cb',
      dark: '#00766c',
      contrastText: '#ffffff',
    },
    background: {
      default: '#607d8b', // Main background
      paper: '#f0f5f5', // Preview panel background
    },
    text: {
      primary: '#f5f5f5', // Light text on dark background
      secondary: '#b0bec5',
    },
    divider: '#90a4ae',
    error: {
      main: '#ff8989', // Invalid input color
    },
    info: {
      main: '#b0bec5', // Card action links
    },
  },
  typography: {
    fontFamily: `'Source Sans 3', 'Arial', sans-serif`,
    h1: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
    },
    h2: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
    },
    h3: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
    },
    h4: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
    },
    h5: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
    },
    h6: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 600,
      fontSize: '1.2rem',
    },
    body1: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 400,
    },
    body2: {
      fontFamily: `'Source Sans 3', sans-serif`,
      fontWeight: 300,
    },
    button: {
      fontFamily: `'Source Code Pro', monospace`,
      fontWeight: 400,
      textTransform: 'uppercase',
    },
    caption: {
      fontFamily: `'Source Code Pro', monospace`,
      fontWeight: 300,
      fontSize: '0.7rem',
    },
    // Custom variants for specific elements
    subtitle1: {
      fontFamily: `'Source Code Pro', monospace`,
      fontWeight: 400,
      fontSize: '1rem',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@300;400&family=Source+Sans+3:wght@300;400;600&display=swap');
        @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
        
        body {
          height: 100vh;
          width: 100vw;
          overflow-y: clip !important;
          background-color: #607d8b;
          color: #f5f5f5;
          font-family: 'Source Sans 3', sans-serif;
        }
      `,
    },
    MuiCard: {
      styleOverrides: {
        root: {
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontFamily: `'Source Code Pro', monospace`,
          fontWeight: 400,
        },
        containedPrimary: {
          backgroundColor: '#26a69a',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: '#00766c',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInputBase-input': {
            color: '#ffffff',
            fontFamily: `'Source Code Pro', monospace`,
          },
          '& .MuiInputLabel-root': {
            color: '#f5f5f5',
          },
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#f5f5f5',
            },
            '&:hover fieldset': {
              borderColor: '#26a69a',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#26a69a',
            },
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#f5f5f5',
          '&.Mui-checked': {
            color: '#26a69a',
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          '& .MuiSwitch-switchBase': {
            '&.Mui-checked': {
              color: '#26a69a',
              '& + .MuiSwitch-track': {
                backgroundColor: '#26a69a',
              },
            },
          },
          '& .MuiSwitch-track': {
            backgroundColor: '#90a4ae',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          backgroundColor: '#f5f5f5',
          color: '#607d8b',
          fontFamily: `'Source Code Pro', monospace`,
          fontWeight: 400,
          textTransform: 'uppercase',
          fontSize: '1rem',
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
          },
        },
      },
    },
    MuiModal: {
      styleOverrides: {
        root: {
          '& .MuiModal-backdrop': {
            backgroundColor: 'rgba(0,0,0,0.7)',
          },
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          '& .MuiPaginationItem-root': {
            color: '#f5f5f5',
            borderColor: '#f5f5f5',
            '&.Mui-selected': {
              backgroundColor: '#26a69a',
              color: '#ffffff',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          border: '1px solid #f5f5f5',
          color: '#f5f5f5',
          backgroundColor: 'transparent',
          fontFamily: `'Source Code Pro', monospace`,
          fontWeight: 400,
          fontSize: '0.7rem',
          '&.domain': {
            border: '1px solid #607d8b',
            color: '#607d8b',
            backgroundColor: '#f5f5f5',
            textTransform: 'uppercase',
          },
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});