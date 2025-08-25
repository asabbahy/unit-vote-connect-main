
/**
 * CSV parsing utilities
 */

/**
 * Parse a CSV string into an array of objects
 * @param csvString The CSV string to parse
 * @param headers Whether the CSV has headers (default: true)
 */
export const parseCSV = (csvString: string, headers = true): Record<string, string>[] => {
  const lines = csvString.trim().split('\n');
  
  if (lines.length === 0) {
    return [];
  }
  
  // Extract headers or use default
  let headerLine: string[];
  let dataLines: string[];
  
  if (headers) {
    headerLine = lines[0].split(',').map(h => h.trim());
    dataLines = lines.slice(1);
  } else {
    // If no headers, use indices as keys
    headerLine = [];
    dataLines = lines;
  }
  
  return dataLines.map(line => {
    const values = parseCSVLine(line);
    const record: Record<string, string> = {};
    
    if (headers) {
      headerLine.forEach((header, index) => {
        if (index < values.length) {
          record[header] = values[index];
        }
      });
    } else {
      values.forEach((value, index) => {
        record[`field${index}`] = value;
      });
    }
    
    return record;
  });
};

/**
 * Parse a single CSV line, handling quoted fields correctly
 */
export const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let currentField = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
        // Double quotes inside quotes - add a single quote
        currentField += '"';
        i++; // Skip the next quote
      } else {
        // Toggle quote mode
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      result.push(currentField.trim());
      currentField = '';
    } else {
      currentField += char;
    }
  }
  
  // Don't forget the last field
  result.push(currentField.trim());
  
  return result;
};
