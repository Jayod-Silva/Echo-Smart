import React from 'react';

export const LoadingGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
          <div className="w-full h-56 bg-gradient-to-r from-gray-200 to-gray-300" />
          <div className="p-6">
            <div className="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-3" />
            <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg mb-2" />
            <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg mb-4 w-3/4" />
            <div className="flex items-center justify-between mb-4">
              <div className="h-8 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg" />
              <div className="h-6 w-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg" />
            </div>
            <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};