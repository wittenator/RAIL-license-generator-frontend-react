import React from 'react';
import {
  Box,
  Skeleton as MuiSkeleton,
  Card,
  CardContent,
  Paper,
} from '@mui/material';

// App Loading Skeleton - Full interface skeleton
export const AppLoadingSkeleton: React.FC = () => (
  <Box
    sx={{
      height: '90vh',
      width: '90vw',
      mx: '5vw',
      mt: '5vh',
      display: 'flex',
      flexDirection: { xs: 'column', md: 'row' },
      gap: { xs: 2, md: 4 },
    }}
  >
    {/* Sidebar Skeleton */}
    <Box sx={{ flex: { xs: 1, md: '0 0 50%' } }}>
      {/* Pagination Skeleton */}
      <Box sx={{ mb: 2, p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 1 }}>
          <MuiSkeleton variant="rounded" width={80} height={32} />
          <MuiSkeleton variant="rounded" width={100} height={32} />
          <MuiSkeleton variant="rounded" width={80} height={32} />
        </Box>
        <MuiSkeleton variant="rounded" height={4} />
      </Box>

      {/* Content Skeleton */}
      <Box sx={{ p: 3 }}>
        {/* Title */}
        <MuiSkeleton variant="text" width="40%" height={32} sx={{ mb: 3 }} />
        
        {/* Cards */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          {[1, 2, 3].map((i) => (
            <Box key={i} sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.33% - 11px)' } }}>
              <Card>
                <CardContent>
                  <MuiSkeleton variant="text" width="60%" height={24} sx={{ mb: 1 }} />
                  <MuiSkeleton variant="text" width="100%" height={60} sx={{ mb: 1 }} />
                  <MuiSkeleton variant="text" width="40%" height={20} />
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>

        {/* Form Section */}
        <MuiSkeleton variant="text" width="30%" height={32} sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          {[1, 2, 3, 4].map((i) => (
            <Box key={i} sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <MuiSkeleton variant="rectangular" width={20} height={20} />
                <MuiSkeleton variant="text" width="80%" height={20} />
              </Box>
            </Box>
          ))}
        </Box>

        {/* Switches */}
        <MuiSkeleton variant="text" width="35%" height={32} sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {[1, 2].map((i) => (
            <Box key={i} sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <MuiSkeleton variant="rounded" width={48} height={24} />
                <MuiSkeleton variant="text" width="70%" height={20} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>

    {/* Preview Panel Skeleton */}
    <Box sx={{ flex: { xs: 1, md: '0 0 41.67%' } }}>
      <Paper sx={{ height: '100%', p: 3, bgcolor: 'background.paper' }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <MuiSkeleton variant="text" width="30%" height={20} sx={{ mx: 'auto', mb: 1 }} />
          <MuiSkeleton variant="text" width="50%" height={24} sx={{ mx: 'auto', mb: 2 }} />
        </Box>

        {/* Domain Icons */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 3 }}>
          {[1, 2, 3].map((i) => (
            <MuiSkeleton key={i} variant="circular" width={40} height={40} />
          ))}
        </Box>

        {/* License Title */}
        <MuiSkeleton variant="text" width="80%" height={48} sx={{ mx: 'auto', mb: 3 }} />

        {/* Restrictions List */}
        <Box>
          <MuiSkeleton variant="text" width="60%" height={24} sx={{ mb: 2 }} />
          {[1, 2, 3, 4, 5].map((i) => (
            <MuiSkeleton key={i} variant="text" width={`${85 + (i % 3) * 5}%`} height={20} sx={{ mb: 1 }} />
          ))}
        </Box>
      </Paper>
    </Box>
  </Box>
);

// Step Content Skeleton
export const StepContentSkeleton: React.FC = () => (
  <Box sx={{ p: 3 }}>
    <MuiSkeleton variant="text" width="40%" height={32} sx={{ mb: 3 }} />
    <MuiSkeleton variant="rounded" height={120} sx={{ mb: 2 }} />
    <MuiSkeleton variant="rounded" height={80} sx={{ mb: 2 }} />
    <Box sx={{ display: 'flex', gap: 2 }}>
      <MuiSkeleton variant="rounded" width={100} height={36} />
      <MuiSkeleton variant="rounded" width={120} height={36} />
    </Box>
  </Box>
);

// License Cards Skeleton
export const LicenseCardsSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
    {[1, 2, 3].map((i) => (
      <Box 
        key={i}
        sx={{ 
          flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.333% - 11px)' },
          minWidth: 0
        }}
      >
        <Card>
          <CardContent>
            <MuiSkeleton variant="text" width="60%" height={32} sx={{ mb: 2 }} />
            <MuiSkeleton variant="text" width="100%" height={60} sx={{ mb: 2 }} />
            <MuiSkeleton variant="text" width="40%" height={24} />
          </CardContent>
        </Card>
      </Box>
    ))}
  </Box>
);

// Restrictions List Skeleton
export const RestrictionsListSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
        <MuiSkeleton variant="rectangular" width={20} height={20} sx={{ mt: 0.5 }} />
        <Box sx={{ flex: 1 }}>
          <MuiSkeleton variant="text" width="80%" height={24} sx={{ mb: 0.5 }} />
          <MuiSkeleton variant="text" width="100%" height={40} />
        </Box>
      </Box>
    ))}
  </Box>
);

// Form Skeleton for different input types
export const FormSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
    <MuiSkeleton variant="text" width="30%" height={32} />
    <MuiSkeleton variant="rounded" height={56} />
    <MuiSkeleton variant="rounded" height={56} />
    <Box sx={{ display: 'flex', gap: 2 }}>
      <MuiSkeleton variant="rounded" width={120} height={36} />
      <MuiSkeleton variant="rounded" width={100} height={36} />
    </Box>
  </Box>
);

// Preview Panel Skeleton
export const PreviewSkeleton: React.FC = () => (
  <Paper sx={{ height: '100%', p: 3, bgcolor: 'background.paper' }}>
    {/* Header */}
    <Box sx={{ textAlign: 'center', mb: 3 }}>
      <MuiSkeleton variant="text" width="30%" height={20} sx={{ mx: 'auto', mb: 1 }} />
      <MuiSkeleton variant="text" width="50%" height={24} sx={{ mx: 'auto', mb: 2 }} />
    </Box>

    {/* Domain Icons */}
    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 3 }}>
      {[1, 2, 3].map((i) => (
        <MuiSkeleton key={i} variant="circular" width={40} height={40} />
      ))}
    </Box>

    {/* License Title */}
    <MuiSkeleton variant="text" width="80%" height={48} sx={{ mx: 'auto', mb: 3 }} />

    {/* Restrictions */}
    <Box>
      <MuiSkeleton variant="text" width="60%" height={24} sx={{ mb: 2 }} />
      {[1, 2, 3, 4, 5].map((i) => (
        <MuiSkeleton key={i} variant="text" width={`${85 + (i % 3) * 5}%`} height={20} sx={{ mb: 1 }} />
      ))}
    </Box>
  </Paper>
);