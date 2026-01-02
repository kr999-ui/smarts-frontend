import React from 'react';

function FilterPanel({ filters, onFilterChange, onClearFilters, searchRows }) {
  const [showFilters, setShowFilters] = React.useState(true);

  // Handle importance score filter
  const toggleImportanceScore = (score) => {
    const newScores = filters.importanceScores.includes(score)
      ? filters.importanceScores.filter(s => s !== score)
      : [...filters.importanceScores, score];
    
    onFilterChange({
      ...filters,
      importanceScores: newScores
    });
  };

  // Handle document type filter
  const toggleDocumentType = (type) => {
    const newTypes = filters.documentTypes.includes(type)
      ? filters.documentTypes.filter(t => t !== type)
      : [...filters.documentTypes, type];
    
    onFilterChange({
      ...filters,
      documentTypes: newTypes
    });
  };

  // Handle search row filter
  const toggleSearchRow = (row) => {
    const newRows = filters.searchRows.includes(row)
      ? filters.searchRows.filter(r => r !== row)
      : [...filters.searchRows, row];
    
    onFilterChange({
      ...filters,
      searchRows: newRows
    });
  };

  const hasActiveFilters = 
    filters.importanceScores.length > 0 ||
    filters.documentTypes.length > 0 ||
    filters.searchRows.length > 0;

  return (
    <div className="filters-section">
      <div className="filters-header">
        <h3>
          🔍 Advanced Filters
          {hasActiveFilters && (
            <span style={{ 
              marginLeft: 'var(--spacing-sm)',
              fontSize: '0.85rem',
              color: 'var(--gray-600)',
              fontWeight: '400'
            }}>
              ({filters.importanceScores.length + filters.documentTypes.length + filters.searchRows.length} active)
            </span>
          )}
        </h3>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowFilters(!showFilters)}
          style={{ padding: 'var(--spacing-xs) var(--spacing-md)' }}
        >
          {showFilters ? 'Hide' : 'Show'}
        </button>
      </div>

      {showFilters && (
        <div className="filter-groups">
          {/* Importance Score Filter */}
          <div className="filter-group">
            <label>Importance Score</label>
            <div className="filter-checkboxes">
              {[5, 4, 3, 2, 1, 0].map(score => {
                const badge = getScoreBadge(score);
                return (
                  <div key={score} className="filter-checkbox">
                    <input
                      type="checkbox"
                      id={`score-${score}`}
                      checked={filters.importanceScores.includes(score)}
                      onChange={() => toggleImportanceScore(score)}
                    />
                    <label htmlFor={`score-${score}`}>
                      {badge.icon} {badge.label} ({score}/5)
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Document Type Filter */}
          <div className="filter-group">
            <label>Document Types</label>
            <div className="filter-checkboxes">
              {['WQMP', 'SWPPP', 'Site Plan', 'Map'].map(type => (
                <div key={type} className="filter-checkbox">
                  <input
                    type="checkbox"
                    id={`doc-${type}`}
                    checked={filters.documentTypes.includes(type)}
                    onChange={() => toggleDocumentType(type)}
                  />
                  <label htmlFor={`doc-${type}`}>
                    Has {type}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Search Row Filter */}
          {searchRows.length > 1 && (
            <div className="filter-group">
              <label>Search Row</label>
              <div className="filter-checkboxes" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {searchRows.map(row => (
                  <div key={row} className="filter-checkbox">
                    <input
                      type="checkbox"
                      id={`row-${row}`}
                      checked={filters.searchRows.includes(row)}
                      onChange={() => toggleSearchRow(row)}
                    />
                    <label htmlFor={`row-${row}`}>
                      Row {row}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Helper function for score badges
function getScoreBadge(score) {
  switch(score) {
    case 5:
      return { icon: '⚫', label: 'CRITICAL' };
    case 4:
      return { icon: '⬛', label: 'HIGH' };
    case 3:
    case 2:
      return { icon: '▫️', label: 'MEDIUM' };
    case 1:
    case 0:
      return { icon: '⬜', label: 'LOW' };
    default:
      return { icon: '❓', label: 'UNKNOWN' };
  }
}

export default FilterPanel;
