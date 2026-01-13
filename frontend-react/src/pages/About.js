import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import BarChartIcon from '@mui/icons-material/BarChart';
import PsychologyIcon from '@mui/icons-material/Psychology';
import FavoriteIcon from '@mui/icons-material/Favorite';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ScienceIcon from '@mui/icons-material/Science';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import GroupIcon from '@mui/icons-material/Group';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import InfoIcon from '@mui/icons-material/Info';

function About() {
  const technologies = [
    { name: 'React', color: '#61dafb' },
    { name: 'Flask', color: '#000000' },
    { name: 'Python', color: '#3776ab' },
    { name: 'Scikit-learn', color: '#f7931e' },
    { name: 'Material-UI', color: '#007fff' },
    { name: 'Plotly', color: '#3f4f75' },
  ];

  const features = [
    {
      icon: <ScienceIcon sx={{ fontSize: 48, color: '#10b981' }} />,
      title: 'Advanced ML Models',
      description: 'Logistic Regression model trained for accurate cardiovascular disease prediction',
    },
    {
      icon: <BarChartIcon sx={{ fontSize: 48, color: '#3b82f6' }} />,
      title: 'Real-time Analytics',
      description: 'Interactive data visualizations and comprehensive statistical analysis',
    },
    {
      icon: <PsychologyIcon sx={{ fontSize: 48, color: '#8b5cf6' }} />,
      title: 'Risk Predictions',
      description: 'AI-powered cardiovascular disease risk assessment with confidence scores',
    },
    {
      icon: <GpsFixedIcon sx={{ fontSize: 48, color: '#f59e0b' }} />,
      title: 'High Accuracy',
      description: 'Trained on 70,000+ patient records with validated medical data',
    },
  ];

  const teamMembers = [
    { name: 'Data Scientists', role: 'ML Model Development', icon: <CodeIcon sx={{ fontSize: 64, color: '#3b82f6' }} /> },
    { name: 'Healthcare Experts', role: 'Medical Validation', icon: <LocalHospitalIcon sx={{ fontSize: 64, color: '#10b981' }} /> },
    { name: 'Full-Stack Developers', role: 'Platform Architecture', icon: <DeveloperModeIcon sx={{ fontSize: 64, color: '#8b5cf6' }} /> },
  ];

  return (
    <Container maxWidth="xl" sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 5, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #f59e0b, #f97316)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)',
          }}
        >
          <InfoIcon sx={{ fontSize: 32, color: '#ffffff' }} />
        </Box>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            color: '#1e293b',
          }}
        >
          About CardioVision AI
        </Typography>
      </Box>

      {/* Project Overview */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1e293b' }}>
        Project Overview
      </Typography>
      <Card sx={{ mb: 6, border: '1px solid #e2e8f0' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
            CardioVision AI is an advanced machine learning platform designed to predict cardiovascular disease risk using
            patient health metrics. By leveraging state-of-the-art algorithms and a comprehensive dataset of over 70,000
            patient records, our system provides accurate risk assessments to support healthcare decision-making.
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
            The platform combines cutting-edge technology with medical expertise to deliver actionable insights, helping
            healthcare providers identify at-risk patients early and implement preventive measures.
          </Typography>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1e293b' }}>
        Key Features
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card
              sx={{
                border: '1px solid #e2e8f0',
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.15)',
                  borderColor: '#10b981',
                },
              }}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Technology Stack */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1e293b' }}>
        Technology Stack
      </Typography>
      <Card sx={{ mb: 6, border: '1px solid #e2e8f0' }}>
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={2}>
            {technologies.map((tech, index) => (
              <Grid item key={index}>
                <Chip
                  label={tech.name}
                  sx={{
                    px: 2,
                    py: 2.5,
                    fontSize: 16,
                    fontWeight: 600,
                    background: `${tech.color}15`,
                    border: `2px solid ${tech.color}30`,
                    '&:hover': {
                      background: `${tech.color}25`,
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Dataset Information */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1e293b' }}>
        Dataset Information
      </Typography>
      <Card sx={{ mb: 6, border: '1px solid #e2e8f0' }}>
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <TrendingUpIcon sx={{ fontSize: 48, color: '#10b981', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#10b981', mb: 1 }}>
                  70,000+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Patient Records
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <ScienceIcon sx={{ fontSize: 48, color: '#3b82f6', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#3b82f6', mb: 1 }}>
                  12
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Health Metrics
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <GpsFixedIcon sx={{ fontSize: 48, color: '#8b5cf6', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#8b5cf6', mb: 1 }}>
                  73%+
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Model Accuracy
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Team */}
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1e293b' }}>
        Development Team
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {teamMembers.map((member, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                border: '1px solid #e2e8f0',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.15)',
                  borderColor: '#3b82f6',
                },
              }}
            >
              <CardContent>
                <Box sx={{ mb: 2 }}>{member.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {member.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {member.role}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Footer Note */}
      <Box
        sx={{
          p: 4,
          borderRadius: 3,
          background: 'rgba(16, 185, 129, 0.08)',
          border: '2px solid #10b98130',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <InfoIcon sx={{ color: '#10b981', fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981' }}>
            Important Note
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ color: '#475569', lineHeight: 1.8 }}>
          This platform is designed as an educational and research tool. While our models achieve high accuracy, they should
          not replace professional medical diagnosis. Always consult qualified healthcare professionals for medical advice
          and treatment decisions.
        </Typography>
      </Box>
    </Container>
  );
}

export default About;
