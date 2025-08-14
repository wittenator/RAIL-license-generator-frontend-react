import React, { useEffect } from 'react';
import {
  Box,
  CssBaseline,
  ThemeProvider,
  useMediaQuery,
  Typography,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';
import { theme } from './theme';
import { useLicenseStore } from './store/licenseStore';
import { fetchAllData, checkBackendAvailability } from './services/api';
import { AppError, classifyError } from './types/errors';

// Components
import ErrorBoundary from './components/error/ErrorBoundary';
import { ToastProvider, useToast } from './components/ui/Toast';
import { AppLoadingSkeleton, StepContentSkeleton } from './components/ui/Skeleton';
import DisclaimerModal from './components/modal/DisclaimerModal';
import Layout from './components/layout/Layout';
import Pagination from './components/layout/Pagination';
import SetupStep from './components/steps/SetupStep';
import CustomizeStep from './components/steps/CustomizeStep';
import FinishStep from './components/steps/FinishStep';
import PreviewPanel from './components/preview/PreviewPanel';

// Main App Component with error handling
const AppContent: React.FC = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<AppError | null>(null);
  const { showError } = useToast();
  
  const {
    currentStep,
    agreed,
    setDomains,
    setRestrictions,
    setSources,
  } = useLicenseStore();

  // Initialize app data with enhanced error handling
  const initializeApp = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Check backend availability
      const isBackendAvailable = await checkBackendAvailability();
      if (!isBackendAvailable) {
        throw new Error('Backend is not available. Please try again later.');
      }
      
      // Fetch all required data
      const { domains, restrictions, sources } = await fetchAllData();
      
      // Update store
      setDomains(domains);
      setRestrictions(restrictions);
      setSources(sources);
      
    } catch (err) {
      console.error('Failed to initialize app:', err);
      const appError = (err as any)?.type ? err as AppError : classifyError(err);
      
      // For critical errors, show in main UI
      if (!appError.recoverable) {
        setError(appError);
      } else {
        // For recoverable errors, show toast with retry option
        showError({
          ...appError,
          action: initializeApp,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initializeApp();
  }, []);

  // Render current step
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'setup':
        return <SetupStep />;
      case 'customize':
        return <CustomizeStep />;
      case 'finish':
        return <FinishStep />;
      default:
        return <SetupStep />;
    }
  };

  // Loading state with skeleton
  if (loading) {
    return (
      <Box
        sx={{
          height: '100vh',
          bgcolor: 'primary.main',
          overflow: 'hidden',
        }}
      >
        <AppLoadingSkeleton />
      </Box>
    );
  }

  // Critical error state
  if (error && !error.recoverable) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: 'primary.main',
          p: 2,
        }}
      >
        <Alert 
          severity="error" 
          sx={{ maxWidth: '500px' }}
          action={
            error.action ? (
              <Button color="inherit" size="small" onClick={error.action}>
                {error.actionLabel || 'Try Again'}
              </Button>
            ) : undefined
          }
        >
          <Typography variant="h6" sx={{ mb: 1 }}>
            {error.message}
          </Typography>
          <Typography>{error.userMessage}</Typography>
          {error.details && process.env.NODE_ENV === 'development' && (
            <Typography variant="body2" sx={{ mt: 1, fontFamily: 'monospace', fontSize: '0.8rem' }}>
              Details: {error.details}
            </Typography>
          )}
        </Alert>
      </Box>
    );
  }

  return (
    <>
      {/* Disclaimer Modal */}
      <DisclaimerModal />
      
      {/* Main Application */}
      <Box
        sx={{
          // Use relative positioning for better mobile behavior
          position: { xs: 'relative', md: 'absolute' },
          height: { xs: '100vh', md: '90vh' },
          minHeight: { xs: '100vh', md: 'auto' },
          top: { xs: 0, md: '5vh' },
          width: { xs: '100%', sm: '95vw', md: '90vw' },
          marginLeft: { xs: 0, sm: '2.5vw', md: '5vw' },
          marginRight: { xs: 0, sm: '2.5vw', md: '5vw' },
          px: { xs: 1, sm: 0 },
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Layout
          pagination={<Pagination />}
          sidebar={
            agreed ? (
              renderCurrentStep()
            ) : (
              <Box sx={{ p: 3, textAlign: 'center', color: 'text.primary' }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Welcome to RAIL License Generator
                </Typography>
                <Typography>
                  Please read and accept the disclaimer to continue.
                </Typography>
              </Box>
            )
          }
          preview={
            agreed ? (
              <PreviewPanel />
            ) : (
              <Box
                sx={{
                  width: '100%',
                  height: '80%',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                }}
              >
                <Typography>
                  License preview will appear here after you accept the disclaimer.
                </Typography>
              </Box>
            )
          }
        />
      </Box>
    </>
  );
};

// Main App with providers and error boundary
const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
