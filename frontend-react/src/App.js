import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Drawer, AppBar, Toolbar, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import FavoriteIcon from '@mui/icons-material/Favorite';
import './App.css';

// Import pages
import Home from './pages/Home';
import RiskAssessment from './pages/RiskAssessment';
import Analytics from './pages/Analytics';
import About from './pages/About';

const drawerWidth = 260;

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#10b981',
    },
    secondary: {
      main: '#3b82f6',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
});

const navigationItems = [
  { text: 'Risk Assessment', icon: <ScienceIcon />, path: '/risk-assessment' },
  { text: 'Analytics', icon: <BarChartIcon />, path: '/analytics' },
  { text: 'About', icon: <InfoIcon />, path: '/about' },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          borderRight: '1px solid #e2e8f0',
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Toolbar sx={{ py: 2, px: 3 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 800,
              color: '#10b981',
              letterSpacing: '-0.5px',
            }}
          >
            CardioVision
          </Typography>
          <Box
            sx={{
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              background: 'linear-gradient(135deg, #10b981, #059669)',
            }}
          >
            <Typography 
              variant="caption" 
              sx={{ 
                fontWeight: 700,
                color: '#ffffff',
                fontSize: '10px',
                letterSpacing: '0.5px',
              }}
            >
              AI
            </Typography>
          </Box>
        </Box>
      </Toolbar>
      <Box sx={{ overflow: 'auto', mt: 2 }}>
        <List>
          {navigationItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ px: 2, mb: 1 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                    color: 'white',
                    '& .MuiListItemIcon-root': {
                      color: 'white',
                    },
                    '&:hover': {
                      background: 'linear-gradient(135deg, #059669, #2563eb)',
                    },
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}

function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>
          <Sidebar />
          <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh' }}>
            <Toolbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/risk-assessment" element={<RiskAssessment />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
