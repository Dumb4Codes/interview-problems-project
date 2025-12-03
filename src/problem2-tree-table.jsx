import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export default function Problem2TreeTable({ data }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const flattenedData = useMemo(() => {
    const result = [];
    
    data.forEach((category, catIdx) => {
      const categoryId = `cat-${catIdx}`;
      result.push({
        id: categoryId,
        level: 0,
        type: 'category',
        name: category.name,
        hasChildren: category.subCategory1.length > 0,
      });

      if (expandedNodes.has(categoryId)) {
        category.subCategory1.forEach((sub1, sub1Idx) => {
          const sub1Id = `${categoryId}-sub1-${sub1Idx}`;
          result.push({
            id: sub1Id,
            level: 1,
            type: 'subCategory1',
            name: sub1.name,
            hasChildren: sub1.subCategory2.length > 0,
          });

          if (expandedNodes.has(sub1Id)) {
            sub1.subCategory2.forEach((sub2, sub2Idx) => {
              const sub2Id = `${sub1Id}-sub2-${sub2Idx}`;
              result.push({
                id: sub2Id,
                level: 2,
                type: 'subCategory2',
                name: sub2.name,
                hasChildren: sub2.items.length > 0,
              });

              if (expandedNodes.has(sub2Id)) {
                sub2.items.forEach((item, itemIdx) => {
                  const itemId = `${sub2Id}-item-${itemIdx}`;
                  result.push({
                    id: itemId,
                    level: 3,
                    type: 'item',
                    name: item.description,
                    itemCode: item.itemCode,
                    description: item.description,
                    quantity: item.quantity,
                    rate: item.rate,
                    hasChildren: false,
                  });
                });
              }
            });
          }
        });
      }
    });

    return result;
  }, [data, expandedNodes]);

  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    const allIds = new Set();
    
    data.forEach((category, catIdx) => {
      const categoryId = `cat-${catIdx}`;
      allIds.add(categoryId);
      
      category.subCategory1.forEach((sub1, sub1Idx) => {
        const sub1Id = `${categoryId}-sub1-${sub1Idx}`;
        allIds.add(sub1Id);
        
        sub1.subCategory2.forEach((sub2, sub2Idx) => {
          const sub2Id = `${sub1Id}-sub2-${sub2Idx}`;
          allIds.add(sub2Id);
        });
      });
    });
    
    setExpandedNodes(allIds);
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  const getIndentClass = (level) => {
    const indents = ['pl-4', 'pl-12', 'pl-20', 'pl-28'];
    return indents[level] || 'pl-4';
  };

  const getRowBackground = (level) => {
    const backgrounds = ['bg-indigo-50', 'bg-blue-50', 'bg-cyan-50', 'bg-white'];
    return backgrounds[level] || 'bg-white';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Hierarchical Bill of Materials
          </h1>
          
          <div className="flex gap-3">
            <button
              onClick={expandAll}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Category / Item</span>
                  </th>
                  <th className="px-4 py-3 text-left border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Item Code</span>
                  </th>
                  <th className="px-4 py-3 text-left border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Description</span>
                  </th>
                  <th className="px-4 py-3 text-right border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Est. Rate</span>
                  </th>
                  <th className="px-4 py-3 text-right border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Qty</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {flattenedData.map((node) => (
                  <tr
                    key={node.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${getRowBackground(node.level)}`}
                  >
                    <td className={`py-3 border-r border-gray-100 ${getIndentClass(node.level)}`}>
                      <div className="flex items-center gap-2">
                        {node.hasChildren ? (
                          <button
                            onClick={() => toggleNode(node.id)}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                          >
                            {expandedNodes.has(node.id) ? (
                              <ChevronDown className="w-4 h-4 text-gray-600" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-gray-600" />
                            )}
                          </button>
                        ) : (
                          <div className="w-6"></div>
                        )}
                        <span className={`${
                          node.type === 'category' ? 'font-bold text-gray-800' :
                          node.type === 'subCategory1' ? 'font-semibold text-gray-700' :
                          node.type === 'subCategory2' ? 'font-medium text-gray-600' :
                          'text-gray-600'
                        }`}>
                          {node.type === 'item' ? node.description : node.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">
                      {node.itemCode || ''}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">
                      {node.type === 'item' ? node.description : ''}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-600 border-r border-gray-100">
                      {node.rate ? `$${node.rate.toFixed(2)}` : ''}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-600">
                      {node.quantity || ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Legend</h3>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-indigo-50 border border-indigo-200"></div>
              <span className="text-gray-600">Category</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-blue-50 border border-blue-200"></div>
              <span className="text-gray-600">Sub Category 1</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-cyan-50 border border-cyan-200"></div>
              <span className="text-gray-600">Sub Category 2</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-white border border-gray-200"></div>
              <span className="text-gray-600">Item</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
