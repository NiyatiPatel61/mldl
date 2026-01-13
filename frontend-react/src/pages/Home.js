import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: <ScienceIcon sx={{ fontSize: 60 }} />,
    title: 'Risk Assessment',
    description: 'Enter patient information to get AI-powered cardiovascular disease risk predictions with personalized health recommendations.',
    color: '#10b981',
    path: '/risk-assessment',
  },
  {
    icon: <BarChartIcon sx={{ fontSize: 60 }} />,
    title: 'Analytics & Insights',
    description: 'Explore population statistics, data distributions, and risk factor correlations from the dataset.',
    color: '#8b5cf6',
    path: '/analytics',
  },
  {
    icon: <InfoIcon sx={{ fontSize: 60 }} />,
    title: 'About & Documentation',
    description: 'Learn about the project methodology, machine learning models, and technology stack.',
    color: '#f59e0b',
    path: '/about',
  },
];

function Home() {
  return (
    <Container maxWidth="xl" sx={{ pb: 6 }}>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 12,
          px: 4,
          mb: 6,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 4,
          boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              border: '3px solid rgba(255, 255, 255, 0.3)',
              mb: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Typography sx={{ fontSize: 60 }}>❤️</Typography>
          </Box>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              color: '#ffffff',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '4rem' },
              letterSpacing: '-0.02em',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
            }}
          >
            CardioVision AI
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.95)', 
              mb: 5, 
              maxWidth: 700, 
              mx: 'auto',
              fontWeight: 400,
              lineHeight: 1.8,
            }}
          >
            Next-Generation Cardiovascular Disease Risk Prediction Platform
          </Typography>
          
          {/* Status Badges */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 14 }}>
                <span style={{ 
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  background: '#22c55e',
                  borderRadius: '50%',
                  marginRight: 8,
                  boxShadow: '0 0 8px #22c55e',
                }} />
                ONLINE
              </Typography>
            </Box>
            <Box
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 14 }}>AI-POWERED</Typography>
            </Box>
            <Box
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
              }}
            >
              <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 14 }}>70K+ DATASET</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Getting Started Info */}
      <Box
        sx={{
          p: 4,
          mb: 5,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
          border: '2px solid #667eea30',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
          },
        }}
      >
        <Typography variant="h6" sx={{ color: '#1e293b', mb: 1.5, fontWeight: 700, pl: 2 }}>
          🚀 Getting Started
        </Typography>
        <Typography sx={{ color: '#64748b', lineHeight: 1.8, pl: 2 }}>
          Navigate using the sidebar to access different features: <strong>Risk Assessment</strong> for predictions,{' '}
          <strong>Analytics</strong> for insights, and <strong>About</strong> for project information.
        </Typography>
      </Box>

      {/* Feature Cards */}
      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card
              component={Link}
              to={feature.path}
              sx={{
                height: '100%',
                textDecoration: 'none',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                border: 'none',
                borderRadius: 4,
                background: `linear-gradient(135deg, ${feature.color}08 0%, ${feature.color}15 100%)`,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: `linear-gradient(90deg, ${feature.color}, ${feature.color}aa)`,
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.4s ease',
                },
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: `0 20px 40px ${feature.color}40`,
                  '&::before': {
                    transform: 'scaleX(1)',
                  },
                },
              }}
            >
              <CardContent sx={{ p: 5 }}>
                <Box 
                  sx={{ 
                    display: 'inline-flex',
                    p: 3,
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}30)`,
                    color: feature.color,
                    mb: 3,
                    boxShadow: `0 8px 24px ${feature.color}30`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'rotate(5deg) scale(1.1)',
                    },
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    color: '#1e293b',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography sx={{ color: '#64748b', lineHeight: 1.8, fontSize: 15 }}>
                  {feature.description}
                </Typography>
                <Box
                  sx={{
                    mt: 3,
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: feature.color,
                    fontWeight: 600,
                    fontSize: 14,
                    '&::after': {
                      content: '"→"',
                      marginLeft: 1,
                      transition: 'transform 0.3s ease',
                    },
                    '&:hover::after': {
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  Explore
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;
