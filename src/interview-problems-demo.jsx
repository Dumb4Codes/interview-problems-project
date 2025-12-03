import React, { useState } from 'react';
import Problem1App from './problem1-app';
import Problem2App from './problem2-app';
import { FileSpreadsheet, Network } from 'lucide-react';

export default function InterviewProblemsDemo() {
  const [selectedProblem, setSelectedProblem] = useState('menu');

  if (selectedProblem === 'problem1') {
    return (
      <div>
        <button
          onClick={() => setSelectedProblem('menu')}
          className="fixed top-4 left-4 z-50 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          ← Back to Menu
        </button>
        <Problem1App />
      </div>
    );
  }

  if (selectedProblem === 'problem2') {
    return (
      <div>
        <button
          onClick={() => setSelectedProblem('menu')}
          className="fixed top-4 left-4 z-50 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          ← Back to Menu
        </button>
        <Problem2App />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            React Interview Problems
          </h1>
          <p className="text-xl text-gray-600">
            Choose a problem to explore
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div
            onClick={() => setSelectedProblem('problem1')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-indigo-500"
          >
            <div className="mb-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <FileSpreadsheet className="w-8 h-8 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Problem 1
              </h2>
              <p className="text-sm text-indigo-600 font-medium mb-4">
                CSV Supplier Rate Comparison
              </p>
            </div>

            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 mt-1">✓</span>
                <span>CSV file upload and parsing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 mt-1">✓</span>
                <span>Heat map visualization (green-yellow-red)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 mt-1">✓</span>
                <span>Percentage difference calculations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 mt-1">✓</span>
                <span>Column freeze, sort, and hide features</span>
              </li>
            </ul>

            <button className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
              Launch Demo
            </button>
          </div>

          <div
            onClick={() => setSelectedProblem('problem2')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-500"
          >
            <div className="mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Network className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Problem 2
              </h2>
              <p className="text-sm text-purple-600 font-medium mb-4">
                Hierarchical Tree Table
              </p>
            </div>

            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">✓</span>
                <span>Multi-level hierarchical data structure</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">✓</span>
                <span>Expandable/collapsible tree nodes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">✓</span>
                <span>4-level hierarchy (Category → Item Code)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">✓</span>
                <span>Visual indentation and color coding</span>
              </li>
            </ul>

            <button className="w-full px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
              Launch Demo
            </button>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-gray-700 mb-3">🚀 Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              React
            </span>
            <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium">
              JavaScript
            </span>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              Tailwind CSS
            </span>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Lucide Icons
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
