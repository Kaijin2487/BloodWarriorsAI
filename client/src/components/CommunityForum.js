import React, { useState, useEffect } from 'react';
import { communityPosts, categories, getPostsByCategory } from '../data/community';
import { Users, MessageCircle, Heart, Calendar, Filter } from 'lucide-react';
import { format } from 'date-fns';

const CommunityForum = () => {
  const [posts, setPosts] = useState(communityPosts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedPost, setExpandedPost] = useState(null);

  useEffect(() => {
    const filteredPosts = getPostsByCategory(selectedCategory);
    setPosts(filteredPosts);
  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setExpandedPost(null);
  };

  const togglePostExpansion = (postId) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Community Forum</h1>
            <p className="text-gray-600">Connect with others in the thalassemia community</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 text-gray-400 mr-2" />
          <h3 className="text-lg font-medium text-gray-900">Filter by Category</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No posts found</h3>
            <p className="mt-1 text-sm text-gray-500">
              No posts match the selected category.
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {format(new Date(post.date), 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {expandedPost === post.id 
                        ? post.content 
                        : post.content.length > 200 
                          ? `${post.content.substring(0, 200)}...` 
                          : post.content
                      }
                    </p>
                    
                    {post.content.length > 200 && (
                      <button
                        onClick={() => togglePostExpansion(post.id)}
                        className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                      >
                        {expandedPost === post.id ? 'Show less' : 'Read more'}
                      </button>
                    )}

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.replies.length} replies
                        </div>
                        <div className="flex items-center">
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes} likes
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {post.replies.length > 0 && (
                  <div className="mt-6 border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      Replies ({post.replies.length})
                    </h4>
                    <div className="space-y-3">
                      {post.replies.map((reply) => (
                        <div key={reply.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                              <Users className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-sm font-medium text-gray-900">
                                  {reply.author}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {format(new Date(reply.date), 'MMM dd, yyyy')}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">
                                {reply.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Information */}
      <div className="bg-purple-50 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <Users className="h-5 w-5 text-purple-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-purple-800">
              Community Guidelines
            </h3>
            <div className="mt-2 text-sm text-purple-700">
              <p>
                This is a supportive community for thalassemia patients, families, and caregivers. 
                Be respectful, supportive, and remember that medical advice should come from healthcare professionals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityForum; 