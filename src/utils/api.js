/**
 * API Utility Functions
 * Handles all backend communication
 */

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

/**
 * Upload and process CSV file
 * @param {File} file - CSV file to upload
 * @returns {Promise<Object>} Upload result
 */
export const uploadAndProcessCSV = async (file) => {
  const formData = new FormData();
  formData.append('csvFile', file);

  try {
    const response = await fetch(`${API_URL}/api/process-csv`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Upload failed');
    }

    return data;
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};

/**
 * Get processing results
 * @param {string} uploadId - Upload ID
 * @returns {Promise<Object>} Results
 */
export const getResults = async (uploadId) => {
  try {
    const response = await fetch(`${API_URL}/api/results/${uploadId}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch results');
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Get results error:', error);
    throw error;
  }
};

/**
 * Download master CSV
 * @param {string} uploadId - Upload ID
 */
export const downloadMasterCSV = (uploadId) => {
  const url = `${API_URL}/api/download-master-csv/${uploadId}`;
  window.open(url, '_blank');
};

/**
 * Download row-specific CSV
 * @param {string} uploadId - Upload ID
 * @param {number} rowNumber - Row number
 */
export const downloadRowCSV = (uploadId, rowNumber) => {
  const url = `${API_URL}/api/download-row-csv/${uploadId}/${rowNumber}`;
  window.open(url, '_blank');
};

/**
 * Check backend health
 * @returns {Promise<Object>} Health status
 */
export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};

/**
 * Get backend status
 * @returns {Promise<Object>} Status info
 */
export const getStatus = async () => {
  try {
    const response = await fetch(`${API_URL}/api/status`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Status check error:', error);
    throw error;
  }
};
