import React from 'react';

function StatsBar({ totalFacilities, filteredFacilities, totalPdfs, processedRows, totalRows }) {
  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{filteredFacilities}</span>
        <span className="stat-label">
          Showing {filteredFacilities !== totalFacilities && `(of ${totalFacilities})`}
        </span>
      </div>

      <div className="stat-item">
        <span className="stat-value">{totalFacilities}</span>
        <span className="stat-label">Total Facilities</span>
      </div>

      <div className="stat-item">
        <span className="stat-value">{totalPdfs}</span>
        <span className="stat-label">Total PDFs</span>
      </div>

      <div className="stat-item">
        <span className="stat-value">{processedRows}/{totalRows}</span>
        <span className="stat-label">Rows Processed</span>
      </div>
    </div>
  );
}

export default StatsBar;
