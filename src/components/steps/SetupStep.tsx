import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  FormControlLabel,
  Checkbox,
  Switch,
  TextField,
  Link,
  Tooltip,
  IconButton,
  useMediaQuery,
  useTheme,
  FormHelperText,
  Alert,
} from '@mui/material';
import { Info, Error } from '@mui/icons-material';
import { useLicenseStore } from '../../store/licenseStore';

const SetupStep: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const {
    licenseType,
    specification,
    permissions,
    projectInfo,
    artifacts,
    validation,
    setLicenseType,
    updateSpecification,
    updatePermissions,
    updateProjectInfo,
    setArtifacts,
    validateField,
    setFieldTouched,
  } = useLicenseStore();

  const licenseOptions = [
    {
      id: 'OpenRAIL',
      title: 'OpenRAIL',
      description: 'These licenses promote free use and re-distribution of the applicable artifact(s), albeit subject to Use Restrictions.',
      examples: 'Examples include Stable Diffusion 2, BigScience',
      exampleLinks: [
        { text: 'Stable Diffusion 2', url: 'https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/blob/main/LICENSE.md' },
        { text: 'BigScience', url: 'https://bigscience.huggingface.co/blog/bigscience-openrail-m' },
      ],
      active: licenseType === 'OpenRAIL',
    },
    {
      id: 'ResearchRAIL',
      title: 'ResearchRAIL',
      description: 'Researchers may want to use this license to allow derivatives but restrict use of the applicable artifact to academic and research purposes only.',
      examples: 'Examples include AIPubs',
      exampleLinks: [
        { text: 'AIPubs', url: 'https://www.licenses.ai/blog/2023/3/3/ai-pubs-rail-licenses' },
      ],
      active: licenseType === 'ResearchRAIL',
    },
    {
      id: 'RAIL',
      title: 'RAIL',
      description: 'These licenses include behavioral-use clauses that aim to reduce the risk of negative outcomes and misuse of AI. They may impose additional terms regarding who may use the licensed artifact and how.',
      examples: 'Examples include Llama 2',
      exampleLinks: [
        { text: 'Llama 2', url: 'https://ai.meta.com/llama/license/' },
      ],
      active: licenseType === 'RAIL',
    },
  ];

  const handleLicenseClick = (licenseId: 'OpenRAIL' | 'ResearchRAIL' | 'RAIL') => {
    setLicenseType(licenseId);
  };

  // Helper function to check if field has errors and is touched
  const hasFieldError = (fieldName: string) => {
    return validation.touched[fieldName] && validation.errors[fieldName]?.length > 0;
  };

  // Helper function to get field errors
  const getFieldErrors = (fieldName: string) => {
    return validation.errors[fieldName] || [];
  };

  // Handle text field changes with validation
  const handleArtifactsChange = (value: string) => {
    setArtifacts(value);
    setFieldTouched('artifacts');
    validateField('artifacts');
  };

  const handleProjectInfoChange = (key: keyof typeof projectInfo, value: string) => {
    updateProjectInfo(key, value);
    setFieldTouched(key === 'url' ? 'projectUrl' : 'additionalInfo');
    validateField(key === 'url' ? 'projectUrl' : 'additionalInfo');
  };

  const handleSpecificationChange = (key: keyof Omit<typeof specification, 'length'>, value: boolean) => {
    updateSpecification(key, value);
    setFieldTouched('specification');
    validateField('specification');
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        maxHeight: { xs: 'none', md: '100%' },
        overflowY: 'auto',
      }}
    >
      {/* Artifacts Name Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
          Licensed Artifact(s):
        </Typography>
        <TextField
          fullWidth
          label="Enter the name of your licensed artifact(s)"
          value={artifacts}
          onChange={(e) => handleArtifactsChange(e.target.value)}
          onBlur={() => setFieldTouched('artifacts')}
          error={hasFieldError('artifacts')}
          helperText={hasFieldError('artifacts') ? getFieldErrors('artifacts')[0] : ''}
          placeholder="e.g., MyAwesome-AI-Model"
          sx={{ mb: 1 }}
        />
        {hasFieldError('artifacts') && (
          <FormHelperText error>
            <Error fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
            {getFieldErrors('artifacts')[0]}
          </FormHelperText>
        )}
      </Box>

      {/* License Type Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ color: 'text.primary' }}>
            License Type:
          </Typography>
          <Tooltip title="OpenRAILs are the default choice, if you would like to restrict free use choose a RAIL license.">
            <IconButton size="small" sx={{ ml: 1, color: 'text.secondary' }}>
              <Info fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {licenseOptions.map((option) => (
            <Box 
              key={option.id}
              sx={{ 
                flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.333% - 11px)' },
                minWidth: 0
              }}
            >
              <Card
                onClick={() => handleLicenseClick(option.id as any)}
                sx={{
                  cursor: 'pointer',
                  height: '100%',
                  // Materialize CSS blue-grey lighten-5 (#eceff1) for active, lighten-2 (#90a4ae) for inactive
                  bgcolor: option.active ? '#eceff1' : '#90a4ae',
                  border: option.active ? '2px solid #26a69a' : '1px solid transparent',
                  color: '#607d8b',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 3,
                  },
                }}
              >
                <CardContent sx={{ pb: 1 }}>
                  <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: 600 }}>
                    {option.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.9rem', lineHeight: 1.4 }}>
                    {option.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ pt: 0 }}>
                  <Typography variant="caption" sx={{ fontSize: '0.8rem' }}>
                    Examples include{' '}
                    {option.exampleLinks.map((link, index) => (
                      <React.Fragment key={index}>
                        <Link
                          href={link.url}
                          target="_blank"
                          rel="noopener"
                          sx={{ color: '#b0bec5', textDecoration: 'underline' }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {link.text}
                        </Link>
                        {index < option.exampleLinks.length - 1 && ', '}
                      </React.Fragment>
                    ))}
                  </Typography>
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Artifact Types Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ color: 'text.primary' }}>
            Artifact Types:
          </Typography>
          <Tooltip title="Select at least one type of artifact you are licensing">
            <IconButton size="small" sx={{ ml: 1, color: 'text.secondary' }}>
              <Info fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        {hasFieldError('specification') && (
          <Alert severity="error" sx={{ mb: 2 }}>
            <Error fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
            {getFieldErrors('specification')[0]}
          </Alert>
        )}
        <Box sx={{ pl: { xs: 0, md: 2 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)' } }}>
              <FormControlLabel
                control={
                  <Checkbox
                    disabled // Data is disabled in original
                    checked={specification.data}
                    onChange={(e) => updateSpecification('data', e.target.checked)}
                  />
                }
                label={
                  <Tooltip title="Data used to pretrain, train or evaluate a Model. Coming soon!">
                    <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                      Data
                    </Typography>
                  </Tooltip>
                }
              />
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)' } }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={specification.application}
                    onChange={(e) => handleSpecificationChange('application', e.target.checked)}
                  />
                }
                label={
                  <Tooltip title="E.g. an API, service, product.">
                    <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                      Application
                    </Typography>
                  </Tooltip>
                }
              />
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)' } }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={specification.model}
                    onChange={(e) => handleSpecificationChange('model', e.target.checked)}
                  />
                }
                label={
                  <Tooltip title="Includes weights, hyper-parameters of an ML Model.">
                    <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                      Model
                    </Typography>
                  </Tooltip>
                }
              />
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)' } }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={specification.sourcecode}
                    onChange={(e) => handleSpecificationChange('sourcecode', e.target.checked)}
                  />
                }
                label={
                  <Tooltip title="Includes code, scripts to process Data, train or run a Model.">
                    <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                      Source Code
                    </Typography>
                  </Tooltip>
                }
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Licensing Conditions Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
          Licensing Conditions:
        </Typography>
        <Box sx={{ pl: { xs: 0, md: 2 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={permissions.derivatives}
                      onChange={(e) => updatePermissions('derivatives', e.target.checked)}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                        Free Use & Redistribution
                      </Typography>
                      <Tooltip title="The licensed artifact(s) and derivatives will need to comply with the use restrictions in this license.">
                        <IconButton size="small" sx={{ ml: 1, color: 'text.secondary' }}>
                          <Info fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  }
                />
              </Box>
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={permissions.researchOnly}
                      onChange={(e) => updatePermissions('researchOnly', e.target.checked)}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography sx={{ color: 'text.primary', fontSize: '1rem' }}>
                        Research Use Only
                      </Typography>
                      <Tooltip title="The licensed artifact(s) and derivatives are permitted for research use only and have to comply with the use restrictions in this license.">
                        <IconButton size="small" sx={{ ml: 1, color: 'text.secondary' }}>
                          <Info fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  }
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Project Information Section */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
          Project Information:
        </Typography>
        <Box sx={{ pl: { xs: 0, md: 2 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' } }}>
              <TextField
                fullWidth
                label="Project URL (Optional)"
                type="url"
                value={projectInfo.url}
                onChange={(e) => handleProjectInfoChange('url', e.target.value)}
                onBlur={() => setFieldTouched('projectUrl')}
                error={hasFieldError('projectUrl')}
                helperText={hasFieldError('projectUrl') ? getFieldErrors('projectUrl')[0] : 'e.g., https://github.com/username/project'}
                inputProps={{ pattern: "(https?://|git@).*" }}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Additional Information (Optional)"
                value={projectInfo.additionalInfo}
                onChange={(e) => handleProjectInfoChange('additionalInfo', e.target.value)}
                onBlur={() => setFieldTouched('additionalInfo')}
                error={hasFieldError('additionalInfo')}
                helperText={hasFieldError('additionalInfo') ? getFieldErrors('additionalInfo')[0] : 'Any additional context about your project'}
                multiline
                rows={3}
                inputProps={{ maxLength: 1000 }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SetupStep;