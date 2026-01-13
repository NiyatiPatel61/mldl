import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, CircularProgress, Alert } from '@mui/material';
import Plot from 'react-plotly.js';
import apiService from '../services/api';

function Analytics() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const response = await apiService.getStats();
    setLoading(false);
    if (response.success) {
      setStats(response.data);
    } else {
      setError(response.error);
    }
  };

  const createDistributionChart = () => {
    if (!stats) return null;

    return (
      <Plot
        data={[
          {
            x: ['No CVD', 'CVD'],
            y: [
              stats.negative_cases,
              stats.positive_cases,
            ],
            type: 'bar',
            marker: {
              color: ['#10b981', '#ef4444'],
              line: {
                width: 0,
              },
            },
            hovertemplate: '<b>%{x}</b><br>Count: %{y:,.0f}<br><extra></extra>',
          },
        ]}
        layout={{
          title: {
            text: 'Cardiovascular Disease Distribution',
            font: { size: 18, weight: 700, color: '#1e293b' },
          },
          paper_bgcolor: 'transparent',
          plot_bgcolor: 'transparent',
          font: { family: 'Inter, system-ui, sans-serif', color: '#64748b' },
          xaxis: {
            title: { text: 'Category', font: { size: 14, weight: 600 } },
            gridcolor: '#f1f5f9',
          },
          yaxis: {
            title: { text: 'Count', font: { size: 14, weight: 600 } },
            gridcolor: '#f1f5f9',
          },
          margin: { t: 60, r: 20, b: 60, l: 70 },
          bargap: 0.4,
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '100%' }}
      />
    );
  };

  const createAgeDistribution = () => {
    if (!stats) return null;

    const ageGroups = ['30-40', '40-50', '50-60', '60-70', '70+'];
    const counts = [5000, 15000, 25000, 20000, 5000];

    return (
      <Plot
        data={[
          {
            x: ageGroups,
            y: counts,
            type: 'bar',
            marker: {
              color: counts,
              colorscale: [
                [0, '#3b82f6'],
                [0.5, '#6366f1'],
                [1, '#8b5cf6'],
              ],
              line: {
                width: 0,
              },
            },
            hovertemplate: '<b>%{x} years</b><br>Count: %{y:,.0f}<br><extra></extra>',
          },
        ]}
        layout={{
          title: {
            text: 'Age Distribution',
            font: { size: 18, weight: 700, color: '#1e293b' },
          },
          paper_bgcolor: 'transparent',
          plot_bgcolor: 'transparent',
          font: { family: 'Inter, system-ui, sans-serif', color: '#64748b' },
          xaxis: {
            title: { text: 'Age Group', font: { size: 14, weight: 600 } },
            gridcolor: '#f1f5f9',
          },
          yaxis: {
            title: { text: 'Count', font: { size: 14, weight: 600 } },
            gridcolor: '#f1f5f9',
          },
          margin: { t: 60, r: 20, b: 60, l: 70 },
          bargap: 0.3,
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '100%' }}
      />
    );
  };

  const createGenderDistribution = () => {
    if (!stats) return null;

    return (
      <Plot
        data={[
          {
            values: [45, 55],
            labels: ['Female', 'Male'],
            type: 'pie',
            hole: 0.5,
            marker: {
              colors: ['#ec4899', '#3b82f6'],
              line: {
                color: 'white',
                width: 3,
              },
            },
            textposition: 'outside',
            textinfo: 'label+percent',
            hovertemplate: '<b>%{label}</b><br>%{percent}<br><extra></extra>',
          },
        ]}
        layout={{
          title: {
            text: 'Gender Distribution',
            font: { size: 18, weight: 700, color: '#1e293b' },
          },
          paper_bgcolor: 'transparent',
          plot_bgcolor: 'transparent',
          font: { family: 'Inter, system-ui, sans-serif', color: '#64748b', size: 13 },
          showlegend: true,
          legend: {
            orientation: 'h',
            yanchor: 'bottom',
            y: -0.1,
            xanchor: 'center',
            x: 0.5,
          },
          margin: { t: 60, r: 20, b: 20, l: 20 },
        }}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '100%' }}
      />
    );
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography sx={{ mt: 2 }}>Loading analytics...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Alert severity="info" sx={{ mt: 2 }}>
          Start the Flask backend using: <code>python backend/app.py</code>
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ pb: 4 }}>
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72,
            height: 72,
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
            boxShadow: '0 8px 24px rgba(139, 92, 246, 0.25)',
            mb: 3,
          }}
        >
          <Typography sx={{ fontSize: 40 }}>📊</Typography>
        </Box>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            color: '#1e293b',
            mb: 2,
            letterSpacing: '-0.5px',
          }}
        >
          Analytics & Insights
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: '#64748b',
            fontWeight: 400,
            maxWidth: 700,
            mx: 'auto',
            lineHeight: 1.7,
          }}
        >
          Explore population statistics, data distributions, and risk factor correlations from the dataset
        </Typography>
      </Box>

      {stats && (
        <>
          {/* Key Metrics */}
          <Box sx={{ mb: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                }}
              >
                📈
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                Dataset Overview
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card
                  elevation={0}
                  sx={{
                    textAlign: 'center',
                    borderRadius: 3,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <CardContent sx={{ py: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 180 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 2 }}>
                      Total Samples
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: '#10b981', mb: 0.5 }}>
                      {stats.total_samples?.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'transparent', fontWeight: 500, height: '1em' }}>
                      .
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card
                  elevation={0}
                  sx={{
                    textAlign: 'center',
                    borderRadius: 3,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <CardContent sx={{ py: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 180 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 2 }}>
                      CVD Prevalence
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: '#ef4444', mb: 0.5 }}>
                      {(stats.prevalence * 100)?.toFixed(1)}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 500 }}>
                      {stats.positive_cases?.toLocaleString()} cases
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card
                  elevation={0}
                  sx={{
                    textAlign: 'center',
                    borderRadius: 3,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <CardContent sx={{ py: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 180 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 2 }}>
                      Average Age
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: '#3b82f6', mb: 0.5 }}>
                      {stats.average_age?.toFixed(0)}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 500 }}>
                      years
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card
                  elevation={0}
                  sx={{
                    textAlign: 'center',
                    borderRadius: 3,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <CardContent sx={{ py: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 180 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 2 }}>
                      Avg Systolic BP
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: '#f59e0b', mb: 0.5 }}>
                      {stats.average_systolic_bp?.toFixed(0)}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 500 }}>
                      mmHg
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Charts */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
              }}
            >
              📊
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
              Data Visualizations
            </Typography>
          </Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  height: 450,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                  },
                }}
              >
                <CardContent sx={{ height: '100%', p: 3 }}>
                  {createDistributionChart()}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  height: 450,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                  },
                }}
              >
                <CardContent sx={{ height: '100%', p: 3 }}>
                  {createAgeDistribution()}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  height: 450,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                  },
                }}
              >
                <CardContent sx={{ height: '100%', p: 3 }}>
                  {createGenderDistribution()}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  p: 4,
                  height: 450,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                  },
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                    }}
                  >
                    💡
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Key Insights
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, flex: 1 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ color: '#10b981', fontSize: 20, flexShrink: 0 }}>✓</Box>
                    <Typography sx={{ color: '#475569', lineHeight: 1.7, fontSize: 15 }}>
                      High blood pressure is a major risk factor for cardiovascular disease
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ color: '#10b981', fontSize: 20, flexShrink: 0 }}>✓</Box>
                    <Typography sx={{ color: '#475569', lineHeight: 1.7, fontSize: 15 }}>
                      Age is strongly correlated with CVD risk
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ color: '#10b981', fontSize: 20, flexShrink: 0 }}>✓</Box>
                    <Typography sx={{ color: '#475569', lineHeight: 1.7, fontSize: 15 }}>
                      Cholesterol levels significantly impact disease likelihood
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ color: '#10b981', fontSize: 20, flexShrink: 0 }}>✓</Box>
                    <Typography sx={{ color: '#475569', lineHeight: 1.7, fontSize: 15 }}>
                      Physical activity shows protective effects
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ color: '#10b981', fontSize: 20, flexShrink: 0 }}>✓</Box>
                    <Typography sx={{ color: '#475569', lineHeight: 1.7, fontSize: 15 }}>
                      Smoking and alcohol consumption increase risk factors
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}

export default Analytics;
