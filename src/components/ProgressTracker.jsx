import React, { useEffect, useRef } from 'react';

function ProgressTracker({ progress }) {
  const logEndRef = useRef(null);

  // Auto-scroll to bottom of logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [progress.logs]);

  // Calculate progress percentage
  const progressPercent = progress.totalRows > 0 
    ? Math.round((progress.currentRow / progress.totalRows) * 100)
    : 0;

  return (
    <div className="progress-section">
      {/* Header */}
      <div className="progress-header">
        <h2>Processing...</h2>
        <div className="progress-stats">
          <span>Row {progress.currentRow}/{progress.totalRows}</span>
          <span>•</span>
          <span>{progress.facilitiesFound} facilities</span>
          <span>•</span>
          <span>{progress.pdfsDownloaded} PDFs</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div 
          className="progress-bar" 
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Progress Percentage */}
      <div style={{ 
        textAlign: 'center', 
        fontFamily: 'var(--font-mono)',
        fontSize: '1.5rem',
        fontWeight: '600',
        marginBottom: 'var(--spacing-lg)',
        color: 'var(--gray-900)'
      }}>
        {progressPercent}%
      </div>

      {/* Live Log */}
      <div className="progress-log">
        {progress.logs.map((log, index) => (
          <div 
            key={index} 
            className={`progress-log-entry ${log.type}`}
          >
            <span style={{ color: 'var(--gray-500)' }}>
              [{new Date(log.timestamp).toLocaleTimeString()}]
            </span>{' '}
            {log.message}
          </div>
        ))}
        <div ref={logEndRef} />
      </div>

      {/* Processing Info */}
      <div style={{
        marginTop: 'var(--spacing-lg)',
        padding: 'var(--spacing-md)',
        background: 'var(--gray-50)',
        borderRadius: 'var(--border-radius)',
        textAlign: 'center',
        color: 'var(--gray-600)',
        fontSize: '0.9rem'
      }}>
        <p>⏳ This may take several minutes depending on the number of rows...</p>
        <p style={{ marginTop: 'var(--spacing-xs)' }}>
          Please keep this window open and do not refresh the page
        </p>
      </div>
    </div>
  );
}

export default ProgressTracker;
