import React, { useState } from 'react';

function FacilityCard({ facility, uploadId }) {
  const [expanded, setExpanded] = useState(false);

  // Get importance badge info
  const getImportanceBadge = (score) => {
    switch(score) {
      case 5:
        return { className: 'badge-critical', icon: '⚫', label: 'CRITICAL' };
      case 4:
        return { className: 'badge-high', icon: '⬛', label: 'HIGH' };
      case 3:
      case 2:
        return { className: 'badge-medium', icon: '▫️', label: 'MEDIUM' };
      case 1:
      case 0:
        return { className: 'badge-low', icon: '⬜', label: 'LOW' };
      default:
        return { className: 'badge-low', icon: '❓', label: 'UNKNOWN' };
    }
  };

  const importanceBadge = getImportanceBadge(facility.importance);

  return (
    <div className={`facility-card ${expanded ? 'expanded' : ''}`}>
      {/* Header - Always Visible */}
      <div 
        className="facility-header"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="facility-info">
          <h3 className="facility-name">{facility.facilityName || 'Unknown Facility'}</h3>
          
          <div className="facility-meta">
            <span>🆔 WDID: {facility.wdid || 'N/A'}</span>
            <span>📍 {facility.address || 'No address'}</span>
            <span>📄 {facility.documentCount || 0} documents</span>
            <span>🔍 Row {facility.searchRow}</span>
          </div>

          <div className="facility-badges">
            {/* Importance Badge */}
            <span className={`badge ${importanceBadge.className}`}>
              {importanceBadge.icon} {importanceBadge.label} ({facility.importance}/5)
            </span>

            {/* Document Type Badges */}
            {facility.wqmp && (
              <span className="badge badge-doc">WQMP</span>
            )}
            {facility.swppp && (
              <span className="badge badge-doc">SWPPP</span>
            )}
            {facility.sitePlan && (
              <span className="badge badge-doc">Site Plan</span>
            )}
            {facility.map && (
              <span className="badge badge-doc">Map</span>
            )}
          </div>
        </div>

        <div className="expand-icon">
          {expanded ? '▲' : '▼'}
        </div>
      </div>

      {/* Details - Collapsible */}
      {expanded && (
        <div className="facility-details">
          {/* Additional Info */}
          <div style={{ 
            padding: 'var(--spacing-md)',
            background: 'var(--gray-50)',
            borderRadius: 'var(--border-radius)',
            marginBottom: 'var(--spacing-lg)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--spacing-md)'
          }}>
            {facility.status && (
              <div>
                <strong style={{ color: 'var(--gray-600)' }}>Status:</strong>{' '}
                <span>{facility.status}</span>
              </div>
            )}
            {facility.region && (
              <div>
                <strong style={{ color: 'var(--gray-600)' }}>Region:</strong>{' '}
                <span>{facility.region}</span>
              </div>
            )}
            {facility.county && (
              <div>
                <strong style={{ color: 'var(--gray-600)' }}>County:</strong>{' '}
                <span>{facility.county}</span>
              </div>
            )}
          </div>

          {/* Documents */}
          {facility.documents && facility.documents.length > 0 ? (
            <>
              <h4 style={{ 
                marginBottom: 'var(--spacing-md)',
                color: 'var(--gray-900)',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                📄 Documents ({facility.documents.length})
              </h4>
              <div className="documents-grid">
                {facility.documents.map((doc, index) => (
                  <div key={index} className="document-item">
                    <div className="document-title">
                      {doc.fileTitle || 'Untitled Document'}
                    </div>
                    
                    <div className="document-meta">
                      <span className="badge badge-doc">
                        {doc.category || 'Other'}
                      </span>
                      
                      {doc.downloadUrl && (
                        <a 
                          href={doc.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="document-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          📥 Download
                        </a>
                      )}
                    </div>

                    {doc.fileType && (
                      <div style={{ 
                        fontSize: '0.75rem', 
                        color: 'var(--gray-500)',
                        marginTop: 'var(--spacing-xs)'
                      }}>
                        Type: {doc.fileType}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>No documents found for this facility</p>
            </div>
          )}

          {/* S3 Folder Link */}
          {facility.s3FolderUrl && (
            <div style={{
              marginTop: 'var(--spacing-lg)',
              padding: 'var(--spacing-md)',
              background: 'var(--gray-50)',
              borderRadius: 'var(--border-radius)',
              textAlign: 'center'
            }}>
              <a 
                href={facility.s3FolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                onClick={(e) => e.stopPropagation()}
              >
                🗂️ View All PDFs in S3
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FacilityCard;
