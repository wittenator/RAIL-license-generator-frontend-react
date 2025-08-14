import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormControlLabel,
  Checkbox,
  Chip,
  useMediaQuery,
  useTheme,
  Collapse,
  Card,
  CardContent,
  Alert,
  FormHelperText,
} from '@mui/material';
import { Error } from '@mui/icons-material';
import { useLicenseStore } from '../../store/licenseStore';
import type { Restriction } from '../../types';

const CustomizeStep: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const {
    domains,
    restrictions,
    sources,
    selectedDomains,
    selectedRestrictions,
    validation,
    toggleDomain,
    toggleRestriction,
    setFieldTouched,
    validateField,
  } = useLicenseStore();
  
  const [selectedDomainId, setSelectedDomainId] = useState<number | ''>('');
  const [currentDomainRestrictions, setCurrentDomainRestrictions] = useState<Restriction[]>([]);

  // Filter restrictions based on selected domain and RAIL Initiative source
  useEffect(() => {
    if (selectedDomainId && restrictions.length > 0) {
      const railSource = sources.find(source => source.name === 'RAIL Initiative');
      const domainRestrictions = restrictions.filter(
        restriction => 
          restriction.domain === selectedDomainId &&
          (railSource ? restriction.source === railSource.id : true)
      );
      setCurrentDomainRestrictions(domainRestrictions);
    } else {
      setCurrentDomainRestrictions([]);
    }
  }, [selectedDomainId, restrictions, sources]);

  const handleDomainSelect = (domainId: number) => {
    setSelectedDomainId(domainId);
    // Auto-add domain to selected domains if not already selected
    const domain = domains.find(d => d.id === domainId);
    if (domain && !selectedDomains.find(d => d.id === domainId)) {
      toggleDomain(domain);
    }
  };

  const handleRestrictionToggle = (restriction: Restriction) => {
    toggleRestriction(restriction);
    setFieldTouched('restrictions');
    validateField('restrictions');
  };

  const isRestrictionSelected = (restrictionId: number) => {
    return selectedRestrictions.some(r => r.id === restrictionId);
  };

  // Helper function to check if field has errors and is touched
  const hasFieldError = (fieldName: string) => {
    return validation.touched[fieldName] && validation.errors[fieldName]?.length > 0;
  };

  // Helper function to get field errors
  const getFieldErrors = (fieldName: string) => {
    return validation.errors[fieldName] || [];
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        maxHeight: { xs: 'none', md: '100%' },
        overflowY: 'auto',
      }}
    >
      {/* Introduction Text */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="body1" sx={{ color: 'text.primary', mb: 2, lineHeight: 1.6 }}>
          Below, we have assembled use restrictions from existing licenses (
          <Typography component="span" sx={{ fontFamily: 'Source Code Pro, monospace', fontSize: '0.9em' }}>
            BigCode, AI2Impact, Llama2, AI Pubs, Stable Diffusion
          </Typography>
          ) which can extend or further specify the use restriction of your custom license. These are grouped by domain. 
          You can maintain a live overview of your choices on the right, while domain specifications are also added in the form of icons. 
          We've preselected and included some commonly used restrictions.
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.9em' }}>
          If you could not find restrictions you were looking for, or would like to make suggestions, please get in touch with us at{' '}
          <Typography component="span" sx={{ fontFamily: 'Source Code Pro, monospace' }}>
            responsibleailicenses[at]gmail.com
          </Typography>
          .
        </Typography>
      </Box>

      {/* Domain Selector */}
      <Box sx={{ mb: 4 }}>
        <FormControl fullWidth>
          <InputLabel 
            id="domain-select-label"
            sx={{ 
              color: '#607d8b',
              '&.Mui-focused': { color: '#26a69a' }
            }}
          >
            Choose the restriction domain
          </InputLabel>
          <Select
            labelId="domain-select-label"
            id="domain-select"
            value={selectedDomainId}
            onChange={(e) => handleDomainSelect(e.target.value as number)}
            label="Choose the restriction domain"
            sx={{
              bgcolor: '#f5f5f5',
              color: '#607d8b',
              fontFamily: 'Source Code Pro, monospace',
              fontWeight: 400,
              textTransform: 'uppercase',
              fontSize: '1rem',
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #26a69a',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #26a69a',
              },
            }}
          >
            <MenuItem value="" disabled>
              <Typography sx={{ fontStyle: 'italic', color: '#999' }}>
                Choose the restriction domain
              </Typography>
            </MenuItem>
            {domains.map((domain) => (
              <MenuItem 
                key={domain.id} 
                value={domain.id}
                sx={{
                  fontFamily: 'Source Code Pro, monospace',
                  textTransform: 'uppercase',
                }}
              >
                {domain.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Validation Error Display - Show if no restrictions selected and touched */}
      {hasFieldError('restrictions') && selectedRestrictions.length === 0 && (
        <Alert severity="error" sx={{ mb: 3 }}>
          <Error fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
          {getFieldErrors('restrictions')[0]}
        </Alert>
      )}

      {/* Selected Domains Display */}
      {selectedDomains.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
            Selected Domains:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {selectedDomains.map((domain) => (
              <Chip
                key={domain.id}
                label={domain.name}
                onDelete={() => toggleDomain(domain)}
                className="domain"
                sx={{
                  border: '1px solid #607d8b',
                  color: '#607d8b',
                  backgroundColor: '#f5f5f5',
                  textTransform: 'uppercase',
                  fontFamily: 'Source Code Pro, monospace',
                  fontWeight: 400,
                  fontSize: '0.7rem',
                  '& .MuiChip-deleteIcon': {
                    color: '#607d8b',
                    '&:hover': {
                      color: '#34515e',
                    },
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Domain Restrictions */}
      <Collapse in={currentDomainRestrictions.length > 0}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
            {selectedDomainId ? domains.find(d => d.id === selectedDomainId)?.name : ''} Restrictions:
          </Typography>
          
          {hasFieldError('restrictions') && (
            <Alert severity="error" sx={{ mb: 2 }}>
              <Error fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
              {getFieldErrors('restrictions')[0]}
            </Alert>
          )}
          
          <Card
            sx={{
              bgcolor: 'rgba(176, 190, 197, 0.1)',
              border: '1px solid rgba(176, 190, 197, 0.3)',
              boxShadow: 'inset 0rem -1rem 1.1rem -0.5rem rgba(96, 125, 139, 0.5)',
              maxHeight: { xs: '400px', md: '500px' },
              overflowY: 'auto',
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {currentDomainRestrictions.map((restriction) => (
                  <Box key={restriction.id}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isRestrictionSelected(restriction.id)}
                          onChange={() => handleRestrictionToggle(restriction)}
                          sx={{
                            color: 'text.primary',
                            '&.Mui-checked': {
                              color: 'secondary.main',
                            },
                            alignSelf: 'flex-start',
                            mt: 0.5,
                          }}
                        />
                      }
                      label={
                        <Box sx={{ pl: 1 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'text.primary',
                              fontWeight: 500,
                              mb: 0.5,
                              fontSize: '0.9rem',
                            }}
                          >
                            {restriction.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'text.secondary',
                              fontSize: '0.8rem',
                              lineHeight: 1.4,
                              textAlign: 'justify',
                            }}
                          >
                            {restriction.description}
                          </Typography>
                        </Box>
                      }
                      sx={{
                        alignItems: 'flex-start',
                        ml: 0,
                        mb: 2,
                        '& .MuiFormControlLabel-label': {
                          width: '100%',
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>
              
              {currentDomainRestrictions.length === 0 && selectedDomainId && (
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    py: 4,
                  }}
                >
                  No restrictions available for this domain.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Box>
      </Collapse>

      {/* Summary */}
      <Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.9em' }}>
          <strong>Selected:</strong> {selectedRestrictions.length} restriction(s) from {selectedDomains.length} domain(s)
        </Typography>
      </Box>
    </Box>
  );
};

export default CustomizeStep;