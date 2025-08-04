import React from 'react';
import { MessageCircle } from 'lucide-react';

const CommunityQueries = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Community Queries</h1>
            <p className="text-gray-600">Answer community questions</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Community Support</h3>
        <p className="mt-1 text-sm text-gray-500">
          This feature will be implemented with backend integration.
        </p>
      </div>
    </div>
  );
};

export default CommunityQueries; 