import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, Eye, EyeOff, Lock, Unlock, ChevronLeft } from 'lucide-react';

export default function Problem1Table({ data, onBack }) {
  const [sortConfig, setSortConfig] = useState(null);
  const [hiddenColumns, setHiddenColumns] = useState(new Set());
  const [freezeColumnIndex, setFreezeColumnIndex] = useState(-1);

  const estimatedRateIndex = data.headers.findIndex(h => 
    h.toLowerCase().includes('estimated') && h.toLowerCase().includes('rate')
  );
  
  const supplierColumns = useMemo(() => {
    const cols = [];
    for (let i = estimatedRateIndex + 1; i < data.headers.length; i++) {
      cols.push(i);
    }
    return cols;
  }, [data.headers, estimatedRateIndex]);

  const getHeatMapColor = (value, min, max) => {
    if (min === max) return 'rgb(255, 255, 0)';
    
    const ratio = (value - min) / (max - min);
    
    let r, g, b;
    if (ratio < 0.5) {
      const localRatio = ratio * 2;
      r = Math.round(255 * localRatio);
      g = 255;
      b = 0;
    } else {
      const localRatio = (ratio - 0.5) * 2;
      r = 255;
      g = Math.round(255 * (1 - localRatio));
      b = 0;
    }
    
    return `rgb(${r}, ${g}, ${b})`;
  };

  const getTextColor = (bgColor) => {
    const rgb = bgColor.match(/\d+/g);
    if (!rgb) return '#000000';
    
    const [r, g, b] = rgb.map(Number);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  };

  const getPercentageDiff = (estimatedRate, actualRate) => {
    const diff = ((actualRate - estimatedRate) / estimatedRate) * 100;
    return `${diff > 0 ? '+' : ''}${diff.toFixed(2)}%`;
  };

  const sortedRows = useMemo(() => {
    if (!sortConfig) return data.rows;
    
    return [...data.rows].sort((a, b) => {
      const aVal = parseFloat(a[sortConfig.column]) || a[sortConfig.column];
      const bVal = parseFloat(b[sortConfig.column]) || b[sortConfig.column];
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      const aStr = String(aVal);
      const bStr = String(bVal);
      return sortConfig.direction === 'asc' 
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });
  }, [data.rows, sortConfig]);

  const handleSort = (columnIndex) => {
    setSortConfig(current => {
      if (!current || current.column !== columnIndex) {
        return { column: columnIndex, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { column: columnIndex, direction: 'desc' };
      }
      return null;
    });
  };

  const toggleColumnVisibility = (columnIndex) => {
    setHiddenColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(columnIndex)) {
        newSet.delete(columnIndex);
      } else {
        newSet.add(columnIndex);
      }
      return newSet;
    });
  };

  const handleFreeze = (columnIndex) => {
    setFreezeColumnIndex(current => current === columnIndex ? -1 : columnIndex);
  };

  const frozenColumns = freezeColumnIndex >= 0 
    ? data.headers.slice(0, freezeColumnIndex + 1).filter((_, idx) => !hiddenColumns.has(idx))
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-[95vw] mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="text-3xl font-bold text-gray-800">
              Supplier Rate Analysis
            </h1>
          </div>
          
          <div className="text-sm text-gray-600">
            {sortedRows.length} items
          </div>
        </div>

        <div className="mb-4 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Column Visibility</h3>
          <div className="flex flex-wrap gap-2">
            {data.headers.map((header, idx) => (
              <button
                key={idx}
                onClick={() => toggleColumnVisibility(idx)}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${
                  hiddenColumns.has(idx)
                    ? 'bg-gray-200 text-gray-500'
                    : 'bg-indigo-100 text-indigo-700'
                }`}
              >
                {hiddenColumns.has(idx) ? (
                  <EyeOff className="w-4 h-4 inline mr-1" />
                ) : (
                  <Eye className="w-4 h-4 inline mr-1" />
                )}
                {header}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 sticky top-0 z-10">
                <tr>
                  {data.headers.map((header, idx) => {
                    if (hiddenColumns.has(idx)) return null;
                    
                    const isFrozen = freezeColumnIndex >= 0 && idx <= freezeColumnIndex;
                    
                    return (
                      <th
                        key={idx}
                        className={`px-4 py-3 text-left border-b border-gray-200 ${
                          isFrozen ? 'sticky left-0 z-20 bg-gray-100' : ''
                        }`}
                        style={isFrozen ? { left: `${frozenColumns.indexOf(header) * 150}px` } : {}}
                      >
                        <div className="flex items-center justify-between gap-2 relative">
                          <span className="font-semibold text-gray-700 text-sm">
                            {header}
                          </span>
                          
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleSort(idx)}
                              className="p-1 hover:bg-gray-200 rounded transition-colors"
                              title="Sort column"
                            >
                              {sortConfig?.column === idx ? (
                                sortConfig.direction === 'asc' ? (
                                  <ArrowUp className="w-4 h-4 text-indigo-600" />
                                ) : (
                                  <ArrowDown className="w-4 h-4 text-indigo-600" />
                                )
                              ) : (
                                <ArrowUp className="w-4 h-4 text-gray-400" />
                              )}
                            </button>
                            
                            <button
                              onClick={() => handleFreeze(idx)}
                              className="p-1 hover:bg-gray-200 rounded transition-colors"
                              title={isFrozen ? 'Unfreeze columns' : 'Freeze columns up to here'}
                            >
                              {isFrozen ? (
                                <Unlock className="w-4 h-4 text-indigo-600" />
                              ) : (
                                <Lock className="w-4 h-4 text-gray-400" />
                              )}
                            </button>
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {sortedRows.map((row, rowIdx) => {
                  const supplierRates = supplierColumns
                    .map(colIdx => parseFloat(row[colIdx]))
                    .filter(val => !isNaN(val));
                  
                  const minRate = Math.min(...supplierRates);
                  const maxRate = Math.max(...supplierRates);
                  const estimatedRate = parseFloat(row[estimatedRateIndex]);

                  return (
                    <tr
                      key={rowIdx}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {row.map((cell, cellIdx) => {
                        if (hiddenColumns.has(cellIdx)) return null;
                        
                        const isFrozen = freezeColumnIndex >= 0 && cellIdx <= freezeColumnIndex;
                        const isSupplierColumn = supplierColumns.includes(cellIdx);
                        const cellValue = parseFloat(cell);
                        
                        let backgroundColor = 'transparent';
                        let textColor = '#000000';
                        
                        if (isSupplierColumn && !isNaN(cellValue)) {
                          backgroundColor = getHeatMapColor(cellValue, minRate, maxRate);
                          textColor = getTextColor(backgroundColor);
                        }

                        return (
                          <td
                            key={cellIdx}
                            className={`px-4 py-3 text-sm ${
                              isFrozen ? 'sticky left-0 z-10 bg-white' : ''
                            }`}
                            style={{
                              backgroundColor: isFrozen ? 'white' : backgroundColor,
                              color: textColor,
                              left: isFrozen ? `${frozenColumns.indexOf(data.headers[cellIdx]) * 150}px` : undefined,
                            }}
                          >
                            <div>
                              <div className="font-medium">{cell}</div>
                              {isSupplierColumn && !isNaN(cellValue) && !isNaN(estimatedRate) && (
                                <div className="text-xs mt-1 opacity-80">
                                  {getPercentageDiff(estimatedRate, cellValue)}
                                </div>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Heat Map Legend</h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(0, 255, 0)' }}></div>
              <span className="text-gray-600">Minimum Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(255, 255, 0)' }}></div>
              <span className="text-gray-600">Medium Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(255, 0, 0)' }}></div>
              <span className="text-gray-600">Maximum Rate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
