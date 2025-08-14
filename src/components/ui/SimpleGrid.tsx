import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

interface SimpleGridProps {
  container?: boolean;
  spacing?: number;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
}

const SimpleGrid: React.FC<SimpleGridProps> = ({
  container,
  spacing = 0,
  children,
  sx,
  xs,
  sm,
  md,
  lg,
}) => {
  if (container) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: spacing,
          ...sx,
        }}
      >
        {children}
      </Box>
    );
  }

  // Grid item
  const getWidth = () => {
    if (xs === 12) return '100%';
    if (sm === 6) return { xs: '100%', sm: '50%' };
    if (md === 4) return { xs: '100%', sm: '50%', md: '33.333%' };
    if (md === 6) return { xs: '100%', md: '50%' };
    return 'auto';
  };

  return (
    <Box
      sx={{
        width: getWidth(),
        minWidth: 0,
        flexShrink: 0,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};

export default SimpleGrid;