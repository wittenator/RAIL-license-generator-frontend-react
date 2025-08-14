import React, { useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Card,
  CardContent,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Download, QrCode } from '@mui/icons-material';
import html2canvas from 'html2canvas';
import QRCodeLib from 'qrcode';
import { useLicenseStore } from '../../store/licenseStore';

const FinishStep: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const bannerRef = useRef<HTMLDivElement>(null);
  
  const {
    selectedFormat,
    setSelectedFormat,
    selectedDomains,
    selectedRestrictions,
    artifacts,
    licenseType,
    specification,
    permissions,
    projectInfo,
  } = useLicenseStore();

  const [downloadUrl, setDownloadUrl] = React.useState<string>('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = React.useState<string>('');

  // Generate license content based on format
  const generateLicenseContent = (format: string) => {
    const specString = [];
    if (specification.data) specString.push('D');
    if (specification.application) specString.push('A');
    if (specification.model) specString.push('M');
    if (specification.sourcecode) specString.push('S');
    
    const title = `${artifacts} ${licenseType}${specString.length > 0 ? '-' + specString.join('') : ''}`;
    
    const restrictions = selectedRestrictions.map((r, index) => `${index + 1}. ${r.description}`).join('\n');
    
    const licenseContent = `${title}

License Information:
- Licensed Artifact(s): ${artifacts}
- License Type: ${licenseType}
- Free Use & Redistribution: ${permissions.derivatives ? 'Yes' : 'No'}
- Research Use Only: ${permissions.researchOnly ? 'Yes' : 'No'}
${projectInfo.url ? `- Project URL: ${projectInfo.url}` : ''}
${projectInfo.additionalInfo ? `- Additional Information: ${projectInfo.additionalInfo}` : ''}

Attachment A: USE RESTRICTIONS

You agree not to Use the Artifact or its Derivatives in any of the following ways:

${restrictions || 'No restrictions selected.'}

Selected Domains: ${selectedDomains.map(d => d.name).join(', ') || 'None'}

🤖 Generated with Claude Code (https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>`;

    switch (format) {
      case 'markdown':
        return licenseContent.replace(/\n/g, '\n\n');
      case 'latex':
        return `\\documentclass{article}
\\usepackage{geometry}
\\geometry{margin=1in}
\\begin{document}
\\title{${title}}
\\maketitle

${licenseContent.replace(/\n/g, '\\\\\n')}

\\end{document}`;
      case 'plain':
      default:
        return licenseContent;
    }
  };

  // Handle format selection
  const handleFormatChange = (format: 'markdown' | 'plain' | 'latex') => {
    setSelectedFormat(format);
    const content = generateLicenseContent(format);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    setDownloadUrl(url);
  };

  // Generate QR code
  const generateQRCode = async () => {
    if (downloadUrl) {
      try {
        const qrDataUrl = await QRCodeLib.toDataURL(downloadUrl, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#ffffff'
          }
        });
        setQrCodeDataUrl(qrDataUrl);
      } catch (error) {
        console.error('Failed to generate QR code:', error);
      }
    }
  };

  // Download QR code
  const downloadQRCode = () => {
    if (qrCodeDataUrl) {
      const link = document.createElement('a');
      link.href = qrCodeDataUrl;
      link.download = `${artifacts || 'license'}-qr-code.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Download domain icon banner
  const downloadBanner = async () => {
    if (bannerRef.current && selectedDomains.length > 0) {
      try {
        const canvas = await html2canvas(bannerRef.current, {
          backgroundColor: '#f0f5f5',
          width: 400,
          height: 100,
        });
        
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `${artifacts || 'license'}-domain-banner.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error('Failed to generate banner:', error);
      }
    }
  };

  // Download license file
  const downloadLicense = () => {
    if (downloadUrl && selectedFormat) {
      const link = document.createElement('a');
      link.href = downloadUrl;
      const extension = selectedFormat === 'latex' ? 'tex' : 'txt';
      link.download = `${artifacts || 'license'}-${licenseType}.${extension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Generate QR code when download URL changes
  useEffect(() => {
    if (downloadUrl) {
      generateQRCode();
    }
  }, [downloadUrl]);

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        maxHeight: { xs: 'none', md: '100%' },
        overflowY: 'auto',
      }}
    >
      {/* Introduction */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="body1" sx={{ color: 'text.primary', mb: 2, lineHeight: 1.6 }}>
          Here, there are various options for exporting your custom license. Note that when downloading the license, 
          the preview on the right will be frontloaded with an adapted full license text including legal definitions 
          and paragraphs depending on the choices you have made.
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.9em', mb: 2 }}>
          Again, always consult an attorney before releasing artifact(s) with a license generated here.
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.9em' }}>
          Please get in touch with us at{' '}
          <Typography component="span" sx={{ fontFamily: 'Source Code Pro, monospace' }}>
            responsibleailicenses[at]gmail.com
          </Typography>
          {' '}for feedback and suggestions. For further reference, see our{' '}
          <Typography
            component="a"
            href="http://arxiv.org/abs/2402.05979"
            target="_blank"
            rel="noopener"
            sx={{ color: 'text.primary', textDecoration: 'underline' }}
          >
            preprint on Standardized Customization of Use Restrictions
          </Typography>
          .
        </Typography>
      </Box>

      {/* License Download Section */}
      <Card sx={{ mb: 4, bgcolor: 'rgba(176, 190, 197, 0.1)' }}>
        <CardContent>
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 3 }}>
            Export License
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
              <FormControl fullWidth>
                <InputLabel 
                  sx={{ 
                    color: '#607d8b',
                    '&.Mui-focused': { color: '#26a69a' }
                  }}
                >
                  Select license format
                </InputLabel>
                <Select
                  value={selectedFormat}
                  onChange={(e) => handleFormatChange(e.target.value as any)}
                  label="Select license format"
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
                  }}
                >
                  <MenuItem value="">
                    <Typography sx={{ fontStyle: 'italic', color: '#999' }}>
                      Select license format
                    </Typography>
                  </MenuItem>
                  <MenuItem value="markdown" sx={{ fontFamily: 'Source Code Pro, monospace' }}>
                    MARKDOWN
                  </MenuItem>
                  <MenuItem value="plain" sx={{ fontFamily: 'Source Code Pro, monospace' }}>
                    RAW TEXT
                  </MenuItem>
                  <MenuItem value="latex" sx={{ fontFamily: 'Source Code Pro, monospace' }}>
                    LATEX
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
            
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
              <Button
                variant="contained"
                onClick={downloadLicense}
                disabled={!selectedFormat}
                startIcon={<Download />}
                fullWidth={isMobile}
                sx={{
                  bgcolor: '#26a69a',
                  color: 'white',
                  fontFamily: 'Source Code Pro, monospace',
                  '&:hover': {
                    bgcolor: '#00766c',
                  },
                  '&:disabled': {
                    bgcolor: '#ccc',
                    color: '#999',
                  },
                }}
              >
                Download
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Domain Icon Banner Section */}
      {selectedDomains.length > 0 && (
        <Card sx={{ mb: 4, bgcolor: 'rgba(176, 190, 197, 0.1)' }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 3 }}>
              Download Domain Icon Banner
            </Typography>
            
            {/* Hidden banner for screenshot */}
            <Box
              ref={bannerRef}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 1,
                p: 2,
                bgcolor: '#f0f5f5',
                borderRadius: 1,
                mb: 2,
                minHeight: '80px',
              }}
            >
              {selectedDomains.map((domain) => (
                <Box
                  key={domain.id}
                  sx={{
                    width: '50px',
                    height: '50px',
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
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </Box>
              ))}
            </Box>
            
            <Button
              variant="contained"
              onClick={downloadBanner}
              startIcon={<Download />}
              fullWidth={isMobile}
              sx={{
                bgcolor: '#26a69a',
                color: 'white',
                fontFamily: 'Source Code Pro, monospace',
                '&:hover': {
                  bgcolor: '#00766c',
                },
              }}
            >
              Download
            </Button>
          </CardContent>
        </Card>
      )}

      {/* QR Code Section */}
      {downloadUrl && (
        <Card sx={{ mb: 4, bgcolor: 'rgba(176, 190, 197, 0.1)' }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
              Generate QR Code
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              (Scan this code to download the license in the format selected above)
            </Typography>
            
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
                {qrCodeDataUrl && (
                  <Box sx={{ textAlign: 'center' }}>
                    <img
                      src={qrCodeDataUrl}
                      alt="QR Code for license download"
                      style={{ maxWidth: '200px', height: 'auto' }}
                    />
                  </Box>
                )}
              </Box>
              
              <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
                <Button
                  variant="contained"
                  onClick={downloadQRCode}
                  disabled={!qrCodeDataUrl}
                  startIcon={<QrCode />}
                  fullWidth={isMobile}
                  sx={{
                    bgcolor: '#26a69a',
                    color: 'white',
                    fontFamily: 'Source Code Pro, monospace',
                    '&:hover': {
                      bgcolor: '#00766c',
                    },
                    '&:disabled': {
                      bgcolor: '#ccc',
                      color: '#999',
                    },
                  }}
                >
                  Download
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Citation Reference */}
      <Divider sx={{ my: 4, bgcolor: 'rgba(255,255,255,0.2)' }} />
      
      <Card sx={{ bgcolor: 'rgba(96, 125, 139, 0.8)', color: 'text.primary' }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Citation Reference
          </Typography>
          <Box
            component="pre"
            sx={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'Source Code Pro, monospace',
              fontSize: '0.8rem',
              lineHeight: 'normal',
              overflow: 'auto',
              bgcolor: 'rgba(0,0,0,0.1)',
              p: 2,
              borderRadius: 1,
            }}
          >
{`@misc{mcduff_standardization_2024,
	title = {On the {Standardization} of {Behavioral} {Use} {Clauses} and {Their} {Adoption} for {Responsible} {Licensing} of {AI}},
	url = {http://arxiv.org/abs/2402.05979},
	doi = {10.48550/arXiv.2402.05979},
	urldate = {2024-02-13},
	publisher = {arXiv},
	author = {McDuff, Daniel and Korjakow, Tim and Cambo, Scott and Benjamin, Jesse Josua and Lee, Jenny and Jernite, Yacine and Ferrandis, Carlos Muñoz and Gokaslan, Aaron and Tarkowski, Alek and Lindley, Joseph and Cooper, A. Feder and Contractor, Danish},
	month = feb,
	year = {2024},
}`}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default FinishStep;