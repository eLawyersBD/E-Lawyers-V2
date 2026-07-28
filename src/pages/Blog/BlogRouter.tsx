import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import BlogHome from './BlogHome';
import BlogPost from './BlogPost';

const BlogRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<BlogHome />} />
      <Route path="/post/:slug" element={<BlogPost />} />
      {/* Redirect old routes if necessary */}
      <Route path="/category/:category" element={<Navigate to="/blog" replace />} />
    </Routes>
  );
};

export default BlogRouter;
