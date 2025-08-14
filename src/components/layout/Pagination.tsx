import React from 'react';
import {
  Box,
  Button,
  LinearProgress,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';
import { useLicenseStore } from '../../store/licenseStore';

const Pagination: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const {
    currentStep,
    setCurrentStep,
    nextStep,
    previousStep,
  } = useLicenseStore();

  const steps = [
    { id: 'setup', label: 'SETUP', progress: 33 },
    { id: 'customize', label: 'CUSTOMIZE', progress: 66 },
    { id: 'finish', label: 'FINISH', progress: 100 },
  ] as const;

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  const currentProgress = steps[currentStepIndex]?.progress || 33;

  const handleStepClick = (stepId: typeof currentStep) => {
    setCurrentStep(stepId);
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      previousStep();
    }
  };

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      nextStep();
    }
  };

  return (
    <Box
      sx={{
        height: { xs: 'auto', md: '10%' },
        width: '100%',
        fontSize: '0.8em',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        p: { xs: 2, md: 1 },
        bgcolor: 'primary.main',
      }}
    >
      {/* Left Arrow */}
      <IconButton
        onClick={handlePrevious}
        disabled={currentStepIndex === 0}
        sx={{
          color: currentStepIndex === 0 ? 'text.secondary' : 'secondary.main',
          mr: { xs: 1, md: 2 },
        }}
      >
        <ChevronLeft />
      </IconButton>

      {/* Step Navigation */}
      <Box
        sx={{
          flex: 1,
          maxWidth: { xs: '100%', md: '70%' },
          minWidth: { xs: '200px', md: 'auto' },
        }}
      >
        {/* Step Buttons */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mb: 1,
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 1, sm: 0 },
          }}
        >
          {steps.map((step, index) => (
            <Button
              key={step.id}
              onClick={() => handleStepClick(step.id)}
              variant={step.id === currentStep ? 'contained' : 'text'}
              sx={{
                flex: { xs: 'none', sm: 1 },
                color: step.id === currentStep ? 'white' : 'text.primary',
                bgcolor: step.id === currentStep ? 'secondary.main' : 'transparent',
                fontSize: { xs: '0.9rem', md: '0.8rem' },
                fontFamily: 'Source Sans 3, sans-serif',
                fontWeight: 500,
                minWidth: { xs: '120px', sm: 'auto' },
                '&:hover': {
                  bgcolor: step.id === currentStep 
                    ? 'secondary.dark' 
                    : 'rgba(255,255,255,0.1)',
                },
                '&.MuiButton-contained': {
                  boxShadow: 'none',
                  '&:hover': {
                    boxShadow: 'none',
                  },
                },
              }}
            >
              {isMobile ? step.label.slice(0, 6) : step.label}
            </Button>
          ))}
        </Box>

        {/* Progress Bar */}
        <Box sx={{ px: { xs: 0, md: 1 } }}>
          <LinearProgress
            variant="determinate"
            value={currentProgress}
            sx={{
              height: 4,
              borderRadius: 2,
              backgroundColor: 'rgba(255,255,255,0.2)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: 'secondary.main',
                borderRadius: 2,
              },
            }}
          />
        </Box>

        {/* Mobile step indicator */}
        {isMobile && (
          <Typography
            variant="caption"
            sx={{
              mt: 1,
              color: 'text.secondary',
              fontSize: '0.7rem',
            }}
          >
            Step {currentStepIndex + 1} of {steps.length}
          </Typography>
        )}
      </Box>

      {/* Right Arrow */}
      <IconButton
        onClick={handleNext}
        disabled={currentStepIndex === steps.length - 1}
        sx={{
          color: currentStepIndex === steps.length - 1 ? 'text.secondary' : 'secondary.main',
          ml: { xs: 1, md: 2 },
        }}
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
};

export default Pagination;