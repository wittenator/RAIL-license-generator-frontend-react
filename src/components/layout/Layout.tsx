import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';

interface LayoutProps {
  sidebar: React.ReactNode;
  preview: React.ReactNode;
  pagination: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ sidebar, preview, pagination }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));

  if (isMobile) {
    return (
      <Box 
        sx={{ 
          minHeight: '100%',
          display: 'flex', 
          flexDirection: 'column',
          pb: 2, // Bottom padding for mobile scrolling
        }}
      >
        {/* Pagination - Fixed at top */}
        <Box sx={{ position: 'sticky', top: 0, zIndex: 10, bgcolor: 'primary.main' }}>
          {pagination}
        </Box>
        
        {/* Scrollable Content */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {/* Form Section */}
          <Box 
            sx={{ 
              mb: 3,
              bgcolor: 'rgba(255,255,255,0.02)',
              borderRadius: 1,
              mx: 1,
            }}
          >
            {sidebar}
          </Box>
          
          {/* Preview Section */}
          <Box 
            sx={{ 
              mx: 1,
              mb: 2,
              '& > *': {
                width: '100% !important',
                height: 'auto !important',
                minHeight: '400px',
              }
            }}
          >
            {preview}
          </Box>
        </Box>
      </Box>
    );
  }

  // Tablet layout - stacked but with better spacing
  if (isTablet) {
    return (
      <Box 
        sx={{ 
          minHeight: '100%',
          display: 'flex', 
          flexDirection: 'column',
          pb: 2,
        }}
      >
        {/* Pagination */}
        <Box sx={{ mb: 1 }}>
          {pagination}
        </Box>
        
        {/* Two-column grid for tablet */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
          flex: 1,
          alignItems: 'start'
        }}>
          {/* Form Section */}
          <Box sx={{ overflowY: 'auto', maxHeight: '70vh' }}>
            {sidebar}
          </Box>
          
          {/* Preview Section */}
          <Box sx={{ 
            position: 'sticky', 
            top: '80px',
            '& > *': {
              width: '100%',
              height: 'auto',
              minHeight: '300px',
            }
          }}>
            {preview}
          </Box>
        </Box>
      </Box>
    );
  }

  // Desktop layout
  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      {/* Left Panel - Forms */}
      <Box sx={{ width: '50%', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {pagination}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {sidebar}
        </Box>
      </Box>

      {/* Spacer */}
      <Box sx={{ width: '8.33%' }} />

      {/* Right Panel - Preview */}
      <Box sx={{ width: '41.67%', height: '100%', display: 'flex', alignItems: 'center' }}>
        {preview}
      </Box>
    </Box>
  );
};

export default Layout;