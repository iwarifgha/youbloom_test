import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from '../views/layout/AppLayout'
import PostsPage from '../views/posts/pages/PostsPage'
import TasksPage from '../views/tasks/pages/TasksPage'
import PostDetailsPage from '../views/posts/pages/DetailPage'
import ProtectedRoute from './ProtectedRoutes'
import LoginPage from '@/views/auth/pages/LoginPage'
 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/posts" replace />} />
          <Route path="posts" element={<PostsPage />} />
          <Route path="posts/:id" element={<PostDetailsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}