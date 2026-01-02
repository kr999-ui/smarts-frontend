import React, { useState } from 'react';

function UploadSection({ file, onFileSelect, onUpload, validationErrors }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      
      // Validate file type
      if (droppedFile.name.endsWith('.csv')) {
        onFileSelect(droppedFile);
      } else {
        alert('Please upload a CSV file');
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <>
      {/* Upload Section */}
      <div 
        className={`upload-section ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('csvInput').click()}
      >
        <div className="upload-icon">📄</div>
        <h2>Upload CSV File</h2>
        <p>
          {file ? (
            <>Selected: <strong>{file.name}</strong> ({(file.size / 1024).toFixed(2)} KB)</>
          ) : (
            <>Drag and drop your CSV file here, or click to browse</>
          )}
        </p>
        <input
          id="csvInput"
          type="file"
          accept=".csv"
          onChange={handleFileInput}
        />
        {file && (
          <button 
            className="btn btn-primary"
            onClick={(e) => {
              e.stopPropagation();
              onUpload();
            }}
          >
            ⚡ Process CSV
          </button>
        )}
      </div>

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <div className="validation-errors">
          <h3>⚠ Validation Errors</h3>
          <ul>
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Instructions */}
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '8px',
        border: '1px solid var(--gray-200)'
      }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--gray-900)' }}>
          📋 CSV Requirements
        </h3>
        <ul style={{ 
          marginLeft: '1.5rem',
          color: 'var(--gray-700)',
          lineHeight: '1.8'
        }}>
          <li>File must be in CSV format (.csv)</li>
          <li>Maximum 100 rows per upload</li>
          <li>Must include required headers (see documentation)</li>
          <li>Date format: MM/DD/YYYY</li>
          <li>SIC Code: 4 digits</li>
          <li>ZIP Code: 5 digits</li>
          <li>Multi-values separated by pipes (|), max 10 per field</li>
        </ul>
      </div>
    </>
  );
}

export default UploadSection;
