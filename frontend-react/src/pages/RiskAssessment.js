import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormControlLabel,
  Checkbox,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import Plot from 'react-plotly.js';
import apiService from '../services/api';

function RiskAssessment() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [modelLoaded, setModelLoaded] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: 1,  // 0=Female, 1=Male
    height: '',
    weight: '',
    ap_hi: '',
    ap_lo: '',
    cholesterol: 1,
    gluc: 1,
    smoke: 0,
    alco: 0,
    active: 1,
  });

  useEffect(() => {
    checkModel();
    // Load saved results and form data from localStorage
    const savedResult = localStorage.getItem('riskAssessmentResult');
    const savedFormData = localStorage.getItem('riskAssessmentFormData');
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
  }, []);

  const checkModel = async () => {
    const response = await apiService.healthCheck();
    if (response.success) {
      setModelLoaded(response.data.model_loaded);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let processedValue = value;
    
    if (type === 'checkbox') {
      processedValue = checked ? 1 : 0;
    } else if (type === 'number' || ['age', 'gender', 'height', 'weight', 'ap_hi', 'ap_lo', 'cholesterol', 'gluc'].includes(name)) {
      processedValue = parseInt(value, 10);
    }
    
    setFormData({
      ...formData,
      [name]: processedValue,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const response = await apiService.predict(formData);
    setLoading(false);

    if (response.success) {
      setResult(response.data);
      // Save results and form data to localStorage
      localStorage.setItem('riskAssessmentResult', JSON.stringify(response.data));
      localStorage.setItem('riskAssessmentFormData', JSON.stringify(formData));
    } else {
      setError(response.error);
    }
  };

  const getRiskColor = (riskLevel) => {
    const colors = {
      Low: '#10b981',
      Medium: '#f59e0b',
      High: '#ef4444',
    };
    return colors[riskLevel] || '#3b82f6';
  };

  const createGaugeChart = () => {
    if (!result) return null;

    const value = result.risk_probability * 100;
    const color = getRiskColor(result.risk_level);

    return (
      <Plot
        data={[
          {
            type: 'indicator',
            mode: 'gauge+number+delta',
            value: value,
            delta: { reference: 50 },
            gauge: {
              axis: { range: [null, 100] },
              bar: { color: color },
              steps: [
                { range: [0, 30], color: 'rgba(16, 185, 129, 0.1)' },
                { range: [30, 70], color: 'rgba(245, 158, 11, 0.1)' },
                { range: [70, 100], color: 'rgba(239, 68, 68, 0.1)' },
              ],
              threshold: {
                line: { color: '#1e293b', width: 4 },
                thickness: 0.75,
                value: 70,
              },
            },
          },
        ]}
        layout={{
          height: 350,
          paper_bgcolor: 'white',
          plot_bgcolor: 'white',
          font: { color: '#1e293b' },
          margin: { t: 60, b: 40, l: 40, r: 40 },
        }}
        config={{ displayModeBar: false }}
        style={{ width: '100%' }}
      />
    );
  };

  return (
    <Container maxWidth="xl" sx={{ pb: 5 }}>
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72,
            height: 72,
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.25)',
            mb: 3,
          }}
        >
          <Typography sx={{ fontSize: 40 }}>❤️</Typography>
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
          Cardiovascular Risk Assessment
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
          Get instant AI-powered cardiovascular disease risk predictions with comprehensive health insights
        </Typography>
      </Box>

      {/* Input Form - Full Width */}
      <Card
        sx={{
          border: 'none',
          borderRadius: 4,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          mb: 4,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
          },
        }}
      >
        <CardContent sx={{ p: 5 }}>
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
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
                    👤
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Patient Information
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#64748b', ml: 6.5 }}>
                  Fill in the details below for risk analysis
                </Typography>
              </Box>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3} sx={{ maxWidth: 1200, mx: 'auto' }}>
                  {/* Age */}
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Age (years)"
                      placeholder="Enter age (e.g., 50)"
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: 1, max: 120 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#10b981',
                            borderWidth: 2,
                          },
                        },
                      }}
                    />
                  </Grid>

                  {/* Gender */}
                  <Grid item xs={12} sm={6} md={4}>
                    <FormControl
                      fullWidth
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#10b981',
                            borderWidth: 2,
                          },
                        },
                      }}
                    >
                      <InputLabel>Gender</InputLabel>
                      <Select name="gender" value={formData.gender} onChange={handleInputChange} label="Gender">
                        <MenuItem value={0}>Female</MenuItem>
                        <MenuItem value={1}>Male</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Height */}
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Height (cm)"
                      placeholder="Enter height in cm (e.g., 170)"
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: 50, max: 250 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    />
                  </Grid>

                  {/* Weight */}
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Weight (kg)"
                      placeholder="Enter weight in kg (e.g., 70)"
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: 10, max: 300 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    />
                  </Grid>

                  {/* Systolic BP */}
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Systolic BP (mmHg)"
                      placeholder="Enter systolic BP (e.g., 120)"
                      type="number"
                      name="ap_hi"
                      value={formData.ap_hi}
                      onChange={handleInputChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: 50, max: 250 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    />
                  </Grid>

                  {/* Diastolic BP */}
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Diastolic BP (mmHg)"
                      placeholder="Enter diastolic BP (e.g., 80)"
                      type="number"
                      name="ap_lo"
                      value={formData.ap_lo}
                      onChange={handleInputChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: 30, max: 200 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    />
                  </Grid>

                  {/* Cholesterol */}
                  <Grid item xs={12} sm={6} md={4}>
                    <FormControl
                      fullWidth
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    >
                      <InputLabel>Cholesterol</InputLabel>
                      <Select
                        name="cholesterol"
                        value={formData.cholesterol}
                        onChange={handleInputChange}
                        label="Cholesterol"
                      >
                        <MenuItem value={1}>✓ Normal</MenuItem>
                        <MenuItem value={2}>⚠ Above Normal</MenuItem>
                        <MenuItem value={3}>⚠ Well Above Normal</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Glucose */}
                  <Grid item xs={12} sm={6} md={4}>
                    <FormControl
                      fullWidth
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          '&:hover fieldset': { borderColor: '#10b981' },
                          '&.Mui-focused fieldset': { borderColor: '#10b981', borderWidth: 2 },
                        },
                      }}
                    >
                      <InputLabel>Glucose</InputLabel>
                      <Select name="gluc" value={formData.gluc} onChange={handleInputChange} label="Glucose">
                        <MenuItem value={1}>✓ Normal</MenuItem>
                        <MenuItem value={2}>⚠ Above Normal</MenuItem>
                        <MenuItem value={3}>⚠ Well Above Normal</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Lifestyle Checkboxes */}
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 2.5,
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                      }}
                    >
                      <Typography variant="subtitle1" sx={{ mb: 2.5, fontWeight: 700, color: '#1e293b' }}>
                        Lifestyle Factors
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.smoke}
                              onChange={handleInputChange}
                              name="smoke"
                              sx={{
                                color: '#94a3b8',
                                '&.Mui-checked': { color: '#10b981' },
                              }}
                            />
                          }
                          label={
                            <Typography sx={{ color: '#475569', fontWeight: 500, fontSize: 15 }}>
                              Smoker
                            </Typography>
                          }
                          sx={{ m: 0 }}
                        />
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.alco}
                              onChange={handleInputChange}
                              name="alco"
                              sx={{
                                color: '#94a3b8',
                                '&.Mui-checked': { color: '#10b981' },
                              }}
                            />
                          }
                          label={
                            <Typography sx={{ color: '#475569', fontWeight: 500, fontSize: 15 }}>
                              Alcohol Consumption
                            </Typography>
                          }
                          sx={{ m: 0 }}
                        />
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.active}
                              onChange={handleInputChange}
                              name="active"
                              sx={{
                                color: '#94a3b8',
                                '&.Mui-checked': { color: '#10b981' },
                              }}
                            />
                          }
                          label={
                            <Typography sx={{ color: '#475569', fontWeight: 500, fontSize: 15 }}>
                              Physically Active
                            </Typography>
                          }
                          sx={{ m: 0 }}
                        />
                      </Box>
                    </Box>
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      size="large"
                      disabled={loading || !modelLoaded}
                      sx={{
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        py: 2.5,
                        fontSize: 17,
                        fontWeight: 700,
                        borderRadius: 2.5,
                        textTransform: 'none',
                        boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #059669, #047857)',
                          boxShadow: '0 12px 32px rgba(16, 185, 129, 0.4)',
                          transform: 'translateY(-2px)',
                        },
                        '&:disabled': {
                          background: '#e2e8f0',
                          color: '#94a3b8',
                          boxShadow: 'none',
                        },
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography sx={{ fontSize: 20 }}>🔬</Typography>
                          <Typography sx={{ fontSize: 17, fontWeight: 700 }}>Generate Risk Assessment</Typography>
                        </Box>
                      )}
                    </Button>
                  </Grid>

                  {!modelLoaded && (
                    <Grid item xs={12}>
                      <Alert severity="warning">
                        Model is loading or unavailable. Please ensure the backend server is running and models are trained.
                      </Alert>
                    </Grid>
                  )}
                </Grid>
              </form>
            </CardContent>
          </Card>

      {/* Results Section */}
      {result || error ? (
        <Box>
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 4,
                borderRadius: 2.5,
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.15)',
              }}
            >
              {error}
            </Alert>
          )}

          {result && (
            <Box>
              {/* Result Cards Grid */}
              <Grid container spacing={4} sx={{ mb: 4 }}>
                {/* Left Card - Patient Summary */}
                <Grid item xs={12} md={4}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      height: '100%',
                      textAlign: 'center',
                      borderRadius: 4,
                      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                      border: '2px solid #bae6fd',
                      boxShadow: '0 4px 20px rgba(59, 130, 246, 0.1)',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 80,
                        height: 80,
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                        mb: 3,
                        boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                      }}
                    >
                      <Typography sx={{ fontSize: 40 }}>👤</Typography>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e40af', mb: 3 }}>
                      Patient Profile
                    </Typography>
                    <Box sx={{ textAlign: 'left', mt: 3 }}>
                      <Typography sx={{ color: '#475569', mb: 1.5, fontSize: 14 }}>
                        <strong>Age:</strong> {result.input?.age} years
                      </Typography>
                      <Typography sx={{ color: '#475569', mb: 1.5, fontSize: 14 }}>
                        <strong>Gender:</strong> {result.input?.gender === 0 ? 'Female' : 'Male'}
                      </Typography>
                      <Typography sx={{ color: '#475569', mb: 1.5, fontSize: 14 }}>
                        <strong>BMI:</strong> {((result.input?.weight || 0) / Math.pow((result.input?.height || 170) / 100, 2)).toFixed(1)}
                      </Typography>
                      <Typography sx={{ color: '#475569', mb: 1.5, fontSize: 14 }}>
                        <strong>BP:</strong> {result.input?.ap_hi}/{result.input?.ap_lo} mmHg
                      </Typography>
                      <Typography sx={{ color: '#475569', mb: 1.5, fontSize: 14 }}>
                        <strong>Cholesterol:</strong> {result.input?.cholesterol === 1 ? 'Normal' : result.input?.cholesterol === 2 ? 'Above Normal' : 'High'}
                      </Typography>
                      <Typography sx={{ color: '#475569', fontSize: 14 }}>
                        <strong>Glucose:</strong> {result.input?.gluc === 1 ? 'Normal' : result.input?.gluc === 2 ? 'Above Normal' : 'High'}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>

                {/* Center Card - Main Result */}
                <Grid item xs={12} md={4}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 5,
                      height: '100%',
                      textAlign: 'center',
                      borderRadius: 4,
                      background: 'white',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                      border: '2px solid',
                      borderColor: `${getRiskColor(result.risk_level)}30`,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '6px',
                        background: `linear-gradient(90deg, ${getRiskColor(result.risk_level)}, ${getRiskColor(result.risk_level)}80)`,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 100,
                        height: 100,
                        borderRadius: '24px',
                        background: `${getRiskColor(result.risk_level)}15`,
                        mb: 3,
                      }}
                    >
                      <Typography sx={{ fontSize: 60 }}>
                        {result.risk_level === 'High' ? '⚠️' : result.risk_level === 'Medium' ? '⚡' : '✅'}
                      </Typography>
                    </Box>
                    <Typography
                      variant="h1"
                      sx={{
                        color: getRiskColor(result.risk_level),
                        fontWeight: 800,
                        mb: 2,
                        fontSize: '4.5rem',
                        letterSpacing: '-2px',
                      }}
                    >
                      {(result.risk_probability * 100).toFixed(1)}%
                    </Typography>
                    <Box
                      sx={{
                        display: 'inline-block',
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        background: `${getRiskColor(result.risk_level)}15`,
                        mb: 3,
                      }}
                    >
                      <Typography sx={{ color: getRiskColor(result.risk_level), fontWeight: 700, fontSize: 18 }}>
                        {result.risk_level.toUpperCase()} RISK
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                      Model: {result.model_used?.replace('_', ' ').toUpperCase()}
                    </Typography>
                  </Paper>
                </Grid>

                {/* Right Card - Lifestyle Factors */}
                <Grid item xs={12} md={4}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      height: '100%',
                      textAlign: 'center',
                      borderRadius: 4,
                      background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
                      border: '2px solid #e9d5ff',
                      boxShadow: '0 4px 20px rgba(139, 92, 246, 0.1)',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 80,
                        height: 80,
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                        mb: 3,
                        boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
                      }}
                    >
                      <Typography sx={{ fontSize: 40 }}>🏃</Typography>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#6d28d9', mb: 3 }}>
                      Lifestyle Factors
                    </Typography>
                    <Box sx={{ textAlign: 'left', mt: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Typography sx={{ fontSize: 24, mr: 2 }}>
                          {result.input?.smoke === 1 ? '🚬' : '🚭'}
                        </Typography>
                        <Typography sx={{ color: '#475569', fontSize: 14 }}>
                          <strong>Smoking:</strong> {result.input?.smoke === 1 ? 'Yes' : 'No'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Typography sx={{ fontSize: 24, mr: 2 }}>
                          {result.input?.alco === 1 ? '🍺' : '🚫'}
                        </Typography>
                        <Typography sx={{ color: '#475569', fontSize: 14 }}>
                          <strong>Alcohol:</strong> {result.input?.alco === 1 ? 'Yes' : 'No'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Typography sx={{ fontSize: 24, mr: 2 }}>
                          {result.input?.active === 1 ? '💪' : '🛋️'}
                        </Typography>
                        <Typography sx={{ color: '#475569', fontSize: 14 }}>
                          <strong>Physical Activity:</strong> {result.input?.active === 1 ? 'Active' : 'Inactive'}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          mt: 3,
                          pt: 3,
                          borderTop: '1px solid #e9d5ff',
                        }}
                      >
                        <Typography sx={{ color: '#6d28d9', fontWeight: 600, fontSize: 13, mb: 1 }}>
                          Risk Factors Identified:
                        </Typography>
                        <Typography sx={{ color: '#475569', fontSize: 12 }}>
                          {[
                            result.input?.smoke === 1 && 'Smoking',
                            result.input?.alco === 1 && 'Alcohol',
                            result.input?.active === 0 && 'Inactive',
                            result.input?.cholesterol > 1 && 'High Cholesterol',
                            result.input?.gluc > 1 && 'High Glucose',
                          ].filter(Boolean).length > 0
                            ? [
                                result.input?.smoke === 1 && 'Smoking',
                                result.input?.alco === 1 && 'Alcohol',
                                result.input?.active === 0 && 'Inactive',
                                result.input?.cholesterol > 1 && 'High Cholesterol',
                                result.input?.gluc > 1 && 'High Glucose',
                              ].filter(Boolean).join(', ')
                            : 'None identified'}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>

              {/* Result Card */}
              <Paper
              elevation={0}
              sx={{
                p: 5,
                mb: 4,
                textAlign: 'center',
                borderRadius: 4,
                background: 'white',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                border: '2px solid',
                borderColor: `${getRiskColor(result.risk_level)}30`,
                position: 'relative',
                overflow: 'hidden',
                maxWidth: 600,
                mx: 'auto',
                display: 'none',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '6px',
                  background: `linear-gradient(90deg, ${getRiskColor(result.risk_level)}, ${getRiskColor(result.risk_level)}80)`,
                },
              }}
            >
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                    height: 100,
                    borderRadius: '24px',
                    background: `${getRiskColor(result.risk_level)}15`,
                    mb: 3,
                  }}
                >
                  <Typography sx={{ fontSize: 60 }}>
                    {result.risk_level === 'High' ? '⚠️' : result.risk_level === 'Medium' ? '⚡' : '✅'}
                  </Typography>
                </Box>
                <Typography
                  variant="h1"
                  sx={{
                    color: getRiskColor(result.risk_level),
                    fontWeight: 800,
                    mb: 2,
                    fontSize: '4.5rem',
                    letterSpacing: '-2px',
                  }}
                >
                  {(result.risk_probability * 100).toFixed(1)}%
                </Typography>
                <Box
                  sx={{
                    display: 'inline-block',
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    background: `${getRiskColor(result.risk_level)}15`,
                    mb: 3,
                  }}
                >
                  <Typography sx={{ color: getRiskColor(result.risk_level), fontWeight: 700, fontSize: 18 }}>
                    {result.risk_level.toUpperCase()} RISK
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                  Model: {result.model_used?.replace('_', ' ').toUpperCase()}
                </Typography>
              </Paper>

              {/* Gauge Chart */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  mb: 4,
                  borderRadius: 4,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  maxWidth: 800,
                  mx: 'auto',
                }}
              >
                {createGaugeChart()}
              </Paper>

              {/* Metrics */}
              <Grid container spacing={3} sx={{ maxWidth: 900, mx: 'auto' }}>
                <Grid item xs={12} sm={4}>
                  <Card
                    elevation={0}
                    sx={{
                      textAlign: 'center',
                      borderRadius: 3,
                      border: 'none',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                      },
                    }}
                  >
                    <CardContent sx={{ py: 3 }}>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 1.5 }}>
                        Risk Level
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: getRiskColor(result.risk_level) }}>
                        {result.risk_level}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card
                    elevation={0}
                    sx={{
                      textAlign: 'center',
                      borderRadius: 3,
                      border: 'none',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                      },
                    }}
                  >
                    <CardContent sx={{ py: 3 }}>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 1.5 }}>
                        Confidence
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: '#3b82f6' }}>
                        {(result.confidence * 100).toFixed(1)}%
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card
                    elevation={0}
                    sx={{
                      textAlign: 'center',
                      borderRadius: 3,
                      border: 'none',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                      },
                    }}
                  >
                    <CardContent sx={{ py: 3 }}>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 1.5 }}>
                        Prediction
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: result.prediction === 1 ? '#ef4444' : '#10b981' }}>
                        {result.prediction === 1 ? 'CVD' : 'Normal'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              {/* Health Recommendations */}
              <Box sx={{ maxWidth: 900, mx: 'auto', mt: 5 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 3 }}>
                  Understanding Your Results
                </Typography>
                
                <Card
                  elevation={0}
                  sx={{
                    mb: 3,
                    borderRadius: 3,
                    border: '1px solid #e2e8f0',
                    background: '#ffffff',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 2 }}>
                      What does {(result.risk_probability * 100).toFixed(1)}% risk mean?
                    </Typography>
                    <Typography sx={{ color: '#475569', lineHeight: 1.8, mb: 2 }}>
                      Your cardiovascular disease risk score is <strong>{(result.risk_probability * 100).toFixed(1)}%</strong>, which indicates a <strong>{result.risk_level.toLowerCase()} risk</strong> level. This means the AI model has assessed your likelihood of having cardiovascular disease based on the health parameters you provided.
                    </Typography>
                    <Typography sx={{ color: '#475569', lineHeight: 1.8 }}>
                      The confidence level of <strong>{(result.confidence * 100).toFixed(1)}%</strong> indicates how certain the model is about this prediction based on patterns learned from over 70,000 patient records.
                    </Typography>
                  </CardContent>
                </Card>

                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: '1px solid #e2e8f0',
                    background: result.risk_level === 'Low' ? '#f0fdf4' : result.risk_level === 'Medium' ? '#fef3c7' : '#fee2e2',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 2 }}>
                      Recommendations
                    </Typography>
                    
                    {result.risk_level === 'Low' && (
                      <Box>
                        <Typography sx={{ color: '#15803d', lineHeight: 1.8, mb: 2, fontWeight: 600 }}>
                          ✅ Great news! Your cardiovascular risk is low.
                        </Typography>
                        <Typography sx={{ color: '#166534', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Maintain</strong> your healthy lifestyle with regular exercise and balanced diet
                        </Typography>
                        <Typography sx={{ color: '#166534', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Continue</strong> monitoring your blood pressure and cholesterol levels annually
                        </Typography>
                        <Typography sx={{ color: '#166534', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Stay active</strong> with at least 150 minutes of moderate exercise per week
                        </Typography>
                        <Typography sx={{ color: '#166534', lineHeight: 1.8 }}>
                          • <strong>Schedule</strong> regular check-ups with your healthcare provider
                        </Typography>
                      </Box>
                    )}
                    
                    {result.risk_level === 'Medium' && (
                      <Box>
                        <Typography sx={{ color: '#b45309', lineHeight: 1.8, mb: 2, fontWeight: 600 }}>
                          ⚠️ Your cardiovascular risk is moderate. Take preventive action.
                        </Typography>
                        <Typography sx={{ color: '#92400e', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Consult</strong> with your doctor to discuss lifestyle modifications
                        </Typography>
                        <Typography sx={{ color: '#92400e', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Monitor</strong> your blood pressure and cholesterol more frequently
                        </Typography>
                        <Typography sx={{ color: '#92400e', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Adopt</strong> heart-healthy diet (reduce sodium, increase fiber)
                        </Typography>
                        <Typography sx={{ color: '#92400e', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Exercise</strong> regularly - aim for 30 minutes daily
                        </Typography>
                        <Typography sx={{ color: '#92400e', lineHeight: 1.8 }}>
                          • <strong>Consider</strong> stress management techniques (meditation, yoga)
                        </Typography>
                      </Box>
                    )}
                    
                    {result.risk_level === 'High' && (
                      <Box>
                        <Typography sx={{ color: '#b91c1c', lineHeight: 1.8, mb: 2, fontWeight: 600 }}>
                          🚨 Your cardiovascular risk is high. Immediate medical attention recommended.
                        </Typography>
                        <Typography sx={{ color: '#991b1b', lineHeight: 1.8, mb: 1 }}>
                          • <strong>See a doctor immediately</strong> for comprehensive cardiovascular evaluation
                        </Typography>
                        <Typography sx={{ color: '#991b1b', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Get tested</strong> for cholesterol, blood sugar, and ECG
                        </Typography>
                        <Typography sx={{ color: '#991b1b', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Discuss</strong> medication options with your healthcare provider
                        </Typography>
                        <Typography sx={{ color: '#991b1b', lineHeight: 1.8, mb: 1 }}>
                          • <strong>Make immediate lifestyle changes</strong> - quit smoking, reduce alcohol
                        </Typography>
                        <Typography sx={{ color: '#991b1b', lineHeight: 1.8 }}>
                          • <strong>Follow up regularly</strong> with your cardiologist
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>

                <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    <strong>Important:</strong> This AI-powered assessment is for informational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for accurate diagnosis and treatment.
                  </Typography>
                </Alert>
              </Box>
            </Box>
          )}
        </Box>
      ) : null}
    </Container>
  );
}

export default RiskAssessment;
