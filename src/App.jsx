import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import RoomDetail from './pages/RoomDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rooms/:id" element={<RoomDetail />} />
          <Route path="rooms" element={<Navigate to="/#rooms" replace />} />
          <Route path="about" element={<Navigate to="/#about" replace />} />
          <Route path="contact" element={<Navigate to="/#contact" replace />} />
          <Route path="booking" element={<Navigate to="/#booking" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
