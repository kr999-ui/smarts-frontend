import React, { useState, useMemo } from 'react';
import FacilityCard from './FacilityCard';
import FilterPanel from './FilterPanel';
import StatsBar from './StatsBar';
import { downloadMasterCSV } from '../utils/api';

function ResultsDisplay({ results, uploadId, onReset }) {
  const [filters, setFilters] = useState({
    importanceScores: [],
    documentTypes: [],
    searchRows: []
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Extract all facilities from results
  const allFacilities = useMemo(() => {
    if (!results || !results.masterData) return [];
    return results.masterData;
  }, [results]);

  // Apply filters and search
  const filteredFacilities = useMemo(() => {
    let filtered = [...allFacilities];

    // Filter by importance score
    if (filters.importanceScores.length > 0) {
      filtered = filtered.filter(f => 
        filters.importanceScores.includes(f.importance)
      );
    }

    // Filter by document types
    if (filters.documentTypes.length > 0) {
      filtered = filtered.filter(f => {
        const hasTypes = filters.documentTypes.every(type => {
          switch(type) {
            case 'WQMP': return f.wqmp;
            case 'SWPPP': return f.swppp;
            case 'Site Plan': return f.sitePlan;
            case 'Map': return f.map;
            default: return false;
          }
        });
        return hasTypes;
      });
    }

    // Filter by search rows
    if (filters.searchRows.length > 0) {
      filtered = filtered.filter(f => 
        filters.searchRows.includes(f.searchRow)
      );
    }

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(f =>
        f.facilityName?.toLowerCase().includes(term) ||
        f.wdid?.toLowerCase().includes(term) ||
        f.address?.toLowerCase().includes(term)
      );
    }

    return filtered;
  }, [allFacilities, filters, searchTerm]);

  // Get unique search rows for filter
  const searchRows = useMemo(() => {
    const rows = [...new Set(allFacilities.map(f => f.searchRow))];
    return rows.sort((a, b) => a - b);
  }, [allFacilities]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      importanceScores: [],
      documentTypes: [],
      searchRows: []
    });
    setSearchTerm('');
  };

  return (
    <div className="results-section">
      {/* Header */}
      <div className="results-header">
        <h2>📊 Results</h2>
        <div className="results-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => downloadMasterCSV(uploadId)}
          >
            📥 Download Master CSV
          </button>
          <button 
            className="btn btn-secondary"
            onClick={onReset}
          >
            🔄 New Upload
          </button>
        </div>
      </div>

      {/* Statistics */}
      <StatsBar 
        totalFacilities={allFacilities.length}
        filteredFacilities={filteredFacilities.length}
        totalPdfs={results.totalPdfs || 0}
        processedRows={results.processedRows || 0}
        totalRows={results.totalRows || 0}
      />

      {/* Search Bar */}
      <div style={{ marginBottom: 'var(--spacing-xl)' }}>
        <input
          type="text"
          placeholder="Search facilities by name, WDID, or address..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: 'var(--spacing-md)',
            fontSize: '1rem',
            border: '1px solid var(--gray-300)',
            borderRadius: 'var(--border-radius)',
            fontFamily: 'var(--font-sans)'
          }}
        />
      </div>

      {/* Filters */}
      <FilterPanel 
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        searchRows={searchRows}
      />

      {/* Active Filters Summary */}
      {(filters.importanceScores.length > 0 || 
        filters.documentTypes.length > 0 || 
        filters.searchRows.length > 0 ||
        searchTerm) && (
        <div style={{
          padding: 'var(--spacing-md)',
          background: 'var(--gray-100)',
          borderRadius: 'var(--border-radius)',
          marginBottom: 'var(--spacing-lg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: 'var(--gray-700)' }}>
            Showing {filteredFacilities.length} of {allFacilities.length} facilities
          </span>
          <button 
            className="btn btn-secondary"
            onClick={clearFilters}
            style={{ padding: 'var(--spacing-xs) var(--spacing-md)' }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Facilities List */}
      {filteredFacilities.length > 0 ? (
        <div className="facilities-list">
          {filteredFacilities.map((facility, index) => (
            <FacilityCard 
              key={`${facility.wdid}-${index}`}
              facility={facility}
              uploadId={uploadId}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No facilities found</h3>
          <p>Try adjusting your filters or search term</p>
        </div>
      )}
    </div>
  );
}

export default ResultsDisplay;
