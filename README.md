# SMARTS Intelligent Document Analyzer - Frontend

React-based frontend for the SMARTS Intelligent Document Analyzer system.

## Features

✅ **CSV Upload** - Drag-and-drop interface with validation  
✅ **Real-time Progress** - WebSocket connection for live updates  
✅ **Results Display** - Collapsible facility cards with importance ratings  
✅ **Advanced Filtering** - Filter by importance score, document type, and search row  
✅ **CSV Exports** - Download master CSV and row-specific CSVs  
✅ **PDF Links** - Direct links to download PDFs from S3  
✅ **Mobile Responsive** - Works on all devices  
✅ **Black & White Design** - Minimalist professional aesthetic

## Quick Start

### Prerequisites

- Node.js 18+ installed
- Backend deployed to Railway
- Backend URL ready

### Installation

1. **Download all frontend files** to your computer

2. **Install dependencies:**
```bash
cd smarts-frontend
npm install
```

3. **Configure environment:**
Create a `.env` file in the root directory:
```
REACT_APP_API_URL=https://your-backend.railway.app
```

4. **Run locally:**
```bash
npm start
```

5. **Build for production:**
```bash
npm run build
```

## Deployment to Vercel

See `DEPLOYMENT_GUIDE.md` for detailed step-by-step instructions with screenshots.

## Project Structure

```
smarts-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UploadSection.jsx
│   │   ├── ProgressTracker.jsx
│   │   ├── ResultsDisplay.jsx
│   │   ├── FacilityCard.jsx
│   │   ├── FilterPanel.jsx
│   │   └── StatsBar.jsx
│   ├── utils/
│   │   ├── api.js
│   │   └── websocket.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── .env
```

## Technology Stack

- **React 18** - UI framework
- **Socket.io Client** - WebSocket real-time communication
- **PapaParse** - CSV parsing
- **IBM Plex Fonts** - Typography

## Backend Connection

This frontend connects to your Railway backend via:
- REST API for CSV upload and results
- WebSocket for real-time progress updates

Make sure your backend URL is correctly set in `.env`

## Support

If you encounter issues:
1. Check that backend is running
2. Verify `.env` has correct backend URL
3. Check browser console for errors
4. Ensure WebSocket connection is established

## License

MIT
