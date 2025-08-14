import React from 'react';
import {
  Box,
  Typography,
  Chip,
  Paper,
  Tooltip,
  IconButton,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Info } from '@mui/icons-material';
import { useLicenseStore } from '../../store/licenseStore';

const PreviewPanel: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const {
    artifacts,
    licenseType,
    specification,
    permissions,
    selectedDomains,
    selectedRestrictions,
  } = useLicenseStore();

  // Generate specification string (D-A-M-S format)
  const getSpecificationString = () => {
    const specs = [];
    if (specification.data) specs.push('D');
    if (specification.application) specs.push('A');
    if (specification.model) specs.push('M');
    if (specification.sourcecode) specs.push('S');
    return specs.length > 0 ? '-' + specs.join('') : '';
  };

  // Live indicator with blinking dot
  const LiveIndicator = () => (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        color: 'slategray',
        fontFamily: 'Source Code Pro, monospace',
        fontWeight: 300,
        fontSize: '0.7rem',
        mb: 1,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box
          sx={{
            width: '0.5rem',
            height: '0.5rem',
            backgroundColor: 'salmon',
            borderRadius: '50%',
            mr: 0.5,
            animation: 'blink 1s infinite',
            '@keyframes blink': {
              '0%, 50%': { opacity: 1 },
              '51%, 100%': { opacity: 0 },
            },
          }}
        />
        LIVE
      </Box>
      <Typography variant="inherit">
        Partial License Preview
      </Typography>
    </Box>
  );

  // License scoping display
  const LicenseScoping = () => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        textAlign: 'center',
        fontFamily: 'Source Code Pro, monospace',
        fontSize: '0.8rem',
        color: '#000',
        mb: 2,
      }}
    >
      <Typography variant="inherit">
        {permissions.derivatives ? 'Free Use ✓' : ''}
      </Typography>
      <Typography variant="inherit">
        {permissions.researchOnly ? 'Research Only ✓' : ''}
      </Typography>
    </Box>
  );

  // Domain icons banner
  const DomainIconBanner = () => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 0.5,
        mb: 2,
        minHeight: '60px',
      }}
    >
      {selectedDomains.map((domain) => (
        <Box
          key={domain.id}
          sx={{
            width: { xs: '40px', md: '50px' },
            height: { xs: '40px', md: '50px' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={`/assets/${domain.name}.png`}
            alt={domain.name}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
            }}
            onError={(e) => {
              // Fallback to a generic icon or hide if image doesn't exist
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </Box>
      ))}
    </Box>
  );

  // License title
  const LicenseTitle = () => (
    <Box
      sx={{
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: '1.4rem',
        mb: 3,
        color: '#000',
      }}
    >
      <Typography variant="inherit" component="span">
        {artifacts || '<Licensed Artifact(s)>'}
      </Typography>
      <Typography variant="inherit" component="span">
        {' '}
      </Typography>
      <Typography variant="inherit" component="span">
        {licenseType}
      </Typography>
      <Typography variant="inherit" component="span">
        {getSpecificationString()}
      </Typography>
    </Box>
  );

  // Restrictions preview
  const RestrictionsPreview = () => (
    <Box
      sx={{
        maxHeight: { xs: '300px', md: '75%' },
        overflowY: 'auto',
      }}
    >
      <Box
        sx={{
          textAlign: 'center',
          color: '#000',
          fontSize: '1.2rem',
          mb: 2,
        }}
      >
        <Typography variant="inherit" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Attachment A:
          <Tooltip title="The full license text will be generated on export.">
            <IconButton size="small" sx={{ ml: 1, color: '#666' }}>
              <Info fontSize="small" />
            </IconButton>
          </Tooltip>
        </Typography>
        <Typography variant="inherit">USE RESTRICTIONS</Typography>
      </Box>
      
      <Typography
        sx={{
          textAlign: 'center',
          fontSize: '0.8rem',
          mb: 2,
          color: '#000',
        }}
      >
        You agree not to Use the Artifact or its Derivatives in any of the following ways:
      </Typography>
      
      <Box
        sx={{
          textAlign: 'left',
          pl: 2,
        }}
      >
        <ol style={{ fontSize: '0.8rem', color: '#000', paddingLeft: '1.5rem' }}>
          {selectedRestrictions.map((restriction, index) => (
            <li key={restriction.id} style={{ marginBottom: '0.5rem', textAlign: 'justify' }}>
              {restriction.description}
            </li>
          ))}
          {selectedRestrictions.length === 0 && (
            <li style={{ fontStyle: 'italic', color: '#666' }}>
              No restrictions selected yet. Use the Customize step to add restrictions.
            </li>
          )}
        </ol>
      </Box>
    </Box>
  );

  if (isMobile) {
    // Mobile layout - full preview in scrollable area
    return (
      <Paper
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: 'background.paper',
          color: '#000',
          borderRadius: 1,
          boxShadow: 2,
          width: '100%',
          // Ensure it's not too tall on mobile
          maxHeight: { xs: '80vh', sm: '60vh' },
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header Section */}
        <Box sx={{ mb: 2 }}>
          <LiveIndicator />
          <LicenseScoping />
          {selectedDomains.length > 0 && <DomainIconBanner />}
          <LicenseTitle />
        </Box>

        {/* Scrollable Restrictions */}
        <Box sx={{ flex: 1, overflowY: 'auto', pr: 1 }}>
          <Typography
            variant="h6"
            sx={{
              textAlign: 'center',
              color: '#000',
              fontSize: '1rem',
              mb: 1,
            }}
          >
            Attachment A: USE RESTRICTIONS
          </Typography>
          
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '0.8rem',
              mb: 2,
              color: '#000',
            }}
          >
            You agree not to Use the Artifact or its Derivatives in any of the following ways:
          </Typography>
          
          <Box sx={{ textAlign: 'left', pl: 1 }}>
            <ol style={{ fontSize: '0.8rem', color: '#000', paddingLeft: '1.2rem' }}>
              {selectedRestrictions.map((restriction) => (
                <li key={restriction.id} style={{ marginBottom: '0.8rem', lineHeight: '1.4' }}>
                  {restriction.description}
                </li>
              ))}
              {selectedRestrictions.length === 0 && (
                <li style={{ fontStyle: 'italic', color: '#666', textAlign: 'center' }}>
                  No restrictions selected yet. Use the Customize step to add restrictions.
                </li>
              )}
            </ol>
          </Box>
        </Box>

        {/* Domain Summary for Mobile */}
        {selectedDomains.length > 0 && (
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee' }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold', mb: 1, display: 'block' }}>
              Domains ({selectedRestrictions.length} restrictions):
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selectedDomains.map((domain) => (
                <Chip
                  key={domain.id}
                  label={domain.name}
                  size="small"
                  sx={{ fontSize: '0.7rem' }}
                />
              ))}
            </Box>
          </Box>
        )}
      </Paper>
    );
  }

  return (
    <Box
      sx={{
        height: '100%',
        fontFamily: 'Times New Roman, Garamond, serif',
        color: '#000',
        fontSize: '0.8rem',
        textAlign: 'left',
        bgcolor: 'background.paper',
        boxShadow: '0rem 1rem 0.1rem -0.5rem black',
        pr: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          maxHeight: '20%',
          textAlign: 'center',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          p: 2,
        }}
      >
        <LiveIndicator />
        <LicenseScoping />
        <DomainIconBanner />
        <LicenseTitle />
      </Box>

      {/* Restrictions Section */}
      <Box
        sx={{
          flex: 1,
          width: '100%',
          px: 2,
          pb: 2,
        }}
      >
        <RestrictionsPreview />
      </Box>
    </Box>
  );
};

export default PreviewPanel;