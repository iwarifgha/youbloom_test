import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from './views/layout/AppLayout'
import PostsPage from './views/posts/pages/PostsPage'
import AboutPage from './views/about/pages/AboutPage'
import PostDetailsPage from './views/posts/pages/DetailPage'
import ProtectedRoute from './router/ProtectedRoutes'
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
            <Route path="about" element={<AboutPage />} />
            {/* <Route path="*" element={<NotFoundPage />} /> */}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}