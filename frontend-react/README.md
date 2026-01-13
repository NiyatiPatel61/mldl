# CardioVision AI - React Frontend

Modern React-based frontend for the CardioVision AI cardiovascular disease risk prediction platform.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Flask backend running on port 5000

### Installation

1. Navigate to the frontend-react directory:
```bash
cd frontend-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
frontend-react/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── pages/              # Page components
│   │   ├── Home.js         # Landing page
│   │   ├── RiskAssessment.js  # Risk prediction interface
│   │   ├── Analytics.js    # Data visualization
│   │   ├── ModelTraining.js   # Model management
│   │   └── About.js        # Project information
│   ├── services/
│   │   └── api.js          # API service layer
│   ├── App.js              # Main app component with routing
│   ├── App.css             # App-level styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🎨 Features

- **Modern UI**: Clean, light-themed interface with Material-UI components
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Predictions**: Instant cardiovascular risk assessments
- **Interactive Charts**: Plotly-powered data visualizations
- **Model Management**: Train and switch between different ML models
- **Analytics Dashboard**: Comprehensive dataset statistics and insights

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks
- **Material-UI**: Component library for consistent UI
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Plotly.js**: Interactive data visualization
- **React-Plotly.js**: React wrapper for Plotly

## 📡 API Integration

The frontend connects to the Flask backend API running on `http://localhost:5000`. Key endpoints:

- `POST /api/predict` - Get risk predictions
- `GET /api/models` - Fetch available models
- `POST /api/train` - Train new models
- `GET /api/stats` - Dataset statistics
- `GET /api/model/info` - Current model information

## 🎯 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 🔧 Configuration

Create a `.env` file in the root directory to configure the API URL:

```env
REACT_APP_API_URL=http://localhost:5000
```

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## 🚀 Deployment

The production build can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is part of an academic machine learning course project.

## 👥 Team

Developed by ML/DL course students as part of the CardioVision AI project.

---

**Note**: Ensure the Flask backend is running before starting the React frontend to enable full functionality.
