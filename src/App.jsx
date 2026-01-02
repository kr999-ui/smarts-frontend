import React, { useState, useEffect } from 'react';
import './App.css';
import UploadSection from './components/UploadSection';
import ProgressTracker from './components/ProgressTracker';
import ResultsDisplay from './components/ResultsDisplay';
import { connectWebSocket, disconnectWebSocket } from './utils/websocket';
import { uploadAndProcessCSV } from './utils/api';

function App() {
  // State management
  const [file, setFile] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({
    currentRow: 0,
    totalRows: 0,
    facilitiesFound: 0,
    pdfsDownloaded: 0,
    logs: []
  });
  const [results, setResults] = useState(null);
  const [uploadId, setUploadId] = useState(null);

  // Connect to WebSocket for real-time updates
  useEffect(() => {
    const socket = connectWebSocket();

    // Listen for progress events
    socket.on('progress', (event) => {
      console.log('Progress event:', event);
      handleProgressEvent(event);
    });

    // Cleanup on unmount
    return () => {
      disconnectWebSocket();
    };
  }, []);

  // Handle progress events from WebSocket
  const handleProgressEvent = (event) => {
    switch (event.type) {
      case 'row_start':
        setProgress(prev => ({
          ...prev,
          currentRow: event.row,
          totalRows: event.totalRows,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Starting Row ${event.row}/${event.totalRows}`,
            type: 'info'
          }]
        }));
        break;

      case 'facility_start':
        setProgress(prev => ({
          ...prev,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Processing facility: ${event.facilityName}`,
            type: 'info'
          }]
        }));
        break;

      case 'facility_complete':
        setProgress(prev => ({
          ...prev,
          facilitiesFound: prev.facilitiesFound + 1,
          pdfsDownloaded: prev.pdfsDownloaded + (event.pdfCount || 0),
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Facility processed - ${event.pdfCount || 0} PDFs found`,
            type: 'success'
          }]
        }));
        break;

      case 'row_complete':
        setProgress(prev => ({
          ...prev,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Row ${event.row} complete - ${event.facilitiesFound} facilities, ${event.pdfsDownloaded} PDFs`,
            type: 'success'
          }]
        }));
        break;

      case 'complete':
        setProgress(prev => ({
          ...prev,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Processing complete! Total: ${event.totalFacilities} facilities, ${event.totalPdfs} PDFs`,
            type: 'success'
          }]
        }));
        setProcessing(false);
        setUploadId(event.uploadId);
        // Fetch final results
        fetchResults(event.uploadId);
        break;

      case 'error':
        setProgress(prev => ({
          ...prev,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `Error: ${event.error}`,
            type: 'error'
          }]
        }));
        setProcessing(false);
        break;

      default:
        console.log('Unknown progress event:', event);
    }
  };

  // Fetch final results from backend
  const fetchResults = async (id) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/results/${id}`);
      if (response.ok) {
        const data = await response.json();
        setResults(data.results);
      }
    } catch (error) {
      console.error('Failed to fetch results:', error);
    }
  };

  // Handle file selection
  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setValidationErrors([]);
    setResults(null);
    setUploadId(null);
    setProgress({
      currentRow: 0,
      totalRows: 0,
      facilitiesFound: 0,
      pdfsDownloaded: 0,
      logs: []
    });
  };

  // Handle CSV upload and processing
  const handleUpload = async () => {
    if (!file) return;

    setValidationErrors([]);
    setProcessing(true);
    setProgress({
      currentRow: 0,
      totalRows: 0,
      facilitiesFound: 0,
      pdfsDownloaded: 0,
      logs: [{
        timestamp: new Date().toISOString(),
        message: 'Starting CSV upload...',
        type: 'info'
      }]
    });

    try {
      const result = await uploadAndProcessCSV(file);
      
      if (result.success) {
        setProgress(prev => ({
          ...prev,
          totalRows: result.rowCount,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: `CSV validated - ${result.rowCount} rows to process`,
            type: 'success'
          }]
        }));
      } else {
        // Validation failed
        setValidationErrors(result.validationErrors || [result.error]);
        setProcessing(false);
        setProgress(prev => ({
          ...prev,
          logs: [...prev.logs, {
            timestamp: new Date().toISOString(),
            message: 'CSV validation failed',
            type: 'error'
          }]
        }));
      }
    } catch (error) {
      console.error('Upload error:', error);
      setValidationErrors([error.message]);
      setProcessing(false);
      setProgress(prev => ({
        ...prev,
        logs: [...prev.logs, {
          timestamp: new Date().toISOString(),
          message: `Upload failed: ${error.message}`,
          type: 'error'
        }]
      }));
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>SMARTS Intelligent Document Analyzer</h1>
          <p>Process California environmental compliance documents with AI-powered analysis</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* Upload Section */}
        {!processing && !results && (
          <UploadSection 
            file={file}
            onFileSelect={handleFileSelect}
            onUpload={handleUpload}
            validationErrors={validationErrors}
          />
        )}

        {/* Progress Tracker */}
        {processing && (
          <ProgressTracker progress={progress} />
        )}

        {/* Results Display */}
        {results && (
          <ResultsDisplay 
            results={results} 
            uploadId={uploadId}
            onReset={() => {
              setFile(null);
              setResults(null);
              setUploadId(null);
              setProgress({
                currentRow: 0,
                totalRows: 0,
                facilitiesFound: 0,
                pdfsDownloaded: 0,
                logs: []
              });
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
