import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ListPage from '../pages/ListPage/ListPage.jsx';
import CreatePage from '../pages/CreatePage/CreatePage.jsx';
import EditPage from '../pages/EditPage/EditPage.jsx';

/**
 * AppRoutes
 * Single place that maps URLs to pages, so App.jsx doesn't need to know
 * anything about routing and pages don't need to know anything about each
 * other's URLs.
 */
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ListPage />} />
      <Route path="/create" element={<CreatePage />} />
      <Route path="/edit/:id" element={<EditPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
