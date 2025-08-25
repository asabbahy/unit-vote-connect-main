
/**
 * CSV conversion utilities
 */

/**
 * Convert an array of objects to a CSV string
 * @param data The array of objects to convert to CSV
 * @param headers Optional array of headers. If not provided, the keys of the first object will be used
 */
export const convertToCSV = (data: Record<string, any>[], headers?: string[]): string => {
  if (data.length === 0) {
    return '';
  }
  
  // Use provided headers or extract from first item
  const csvHeaders = headers || Object.keys(data[0]);
  
  // Create header row
  let csvString = csvHeaders.join(',') + '\n';
  
  // Add data rows
  data.forEach(item => {
    const values = csvHeaders.map(header => {
      const value = item[header];
      
      // Handle different data types
      if (value === null || value === undefined) {
        return '';
      } else if (typeof value === 'string') {
        // Escape quotes and wrap in quotes if it contains a comma or quotes
        const escaped = value.replace(/"/g, '""');
        return (escaped.includes(',') || escaped.includes('"')) ? `"${escaped}"` : escaped;
      } else if (typeof value === 'boolean') {
        return value ? 'true' : 'false';
      } else {
        return String(value);
      }
    });
    
    csvString += values.join(',') + '\n';
  });
  
  return csvString;
};

/**
 * Download data as a CSV file
 */
export const downloadCSV = (csvData: string, filename: string): void => {
  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  // Create a URL for the blob
  const url = URL.createObjectURL(blob);
  
  // Setup the link
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  // Add to the DOM
  document.body.appendChild(link);
  
  // Trigger the download
  link.click();
  
  // Clean up
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
