import React, { useState } from 'react';
import Problem1Upload from './problem1-csv-upload';
import Problem1Table from './problem1-table';

export default function Problem1App() {
  const [csvData, setCsvData] = useState(null);

  const handleDataLoaded = (data) => {
    setCsvData(data);
  };

  const handleBack = () => {
    setCsvData(null);
  };

  return (
    <div>
      {!csvData ? (
        <Problem1Upload onDataLoaded={handleDataLoaded} />
      ) : (
        <Problem1Table data={csvData} onBack={handleBack} />
      )}
    </div>
  );
}
