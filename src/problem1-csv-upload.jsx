import React, { useState } from 'react';
import { Upload, FileSpreadsheet } from 'lucide-react';

export default function Problem1Upload({ onDataLoaded }) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  const parseCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(line => 
      line.split(',').map(cell => cell.trim())
    );
    
    return { headers, rows };
  };

  const handleFile = (file) => {
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file');
      return;
    }

    setFileName(file.name);
    setError('');

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const data = parseCSV(text);
        onDataLoaded(data);
      } catch (err) {
        setError('Error parsing CSV file');
      }
    };
    reader.readAsText(file);
  };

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
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Supplier Rate Comparison
          </h1>
          <p className="text-gray-600">
            Upload your Bill of Materials CSV to analyze supplier rates
          </p>
        </div>

        <div
          className={`bg-white rounded-2xl shadow-xl p-12 border-2 border-dashed transition-all duration-300 ${
            dragActive
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-300 hover:border-indigo-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="text-center">
            <div className="mb-6">
              {fileName ? (
                <FileSpreadsheet className="w-20 h-20 mx-auto text-green-500" />
              ) : (
                <Upload className="w-20 h-20 mx-auto text-gray-400" />
              )}
            </div>

            {fileName ? (
              <div className="mb-6">
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  File Selected
                </p>
                <p className="text-indigo-600 font-medium">{fileName}</p>
              </div>
            ) : (
              <div className="mb-6">
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  Drop your CSV file here
                </p>
                <p className="text-gray-500">or click to browse</p>
              </div>
            )}

            <input
              type="file"
              id="file-upload"
              accept=".csv"
              onChange={handleChange}
              className="hidden"
            />
            <label
              htmlFor="file-upload"
              className="inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg cursor-pointer hover:bg-indigo-700 transition-colors duration-200"
            >
              {fileName ? 'Choose Different File' : 'Select CSV File'}
            </label>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-700 mb-3">Expected CSV Format:</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• Item Code</p>
            <p>• Material</p>
            <p>• Quantity</p>
            <p>• Estimated Rate</p>
            <p>• Supplier 1 (Rate)</p>
            <p>• Supplier 2 (Rate)</p>
            <p>• Supplier 3 (Rate)</p>
            <p>• Supplier 4 (Rate)</p>
            <p>• Supplier 5 (Rate)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
