import { BrowserRouter, Routes, Route } from "react-router"
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Reservations from './pages/Reservations.jsx'
import Confirmation from './pages/Confirmation.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollTop from "./components/layout/ScrollTop.jsx"
import AdminRoot from "./components/layout/AdminRoot.jsx"
import ProtectedRoute from "./components/layout/ProtectedRoute.jsx"
import AdminLayout from "./components/layout/AdminLayout.jsx"

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservaciones" element={<Reservations />} />
          <Route path="/reservaciones/confirmacion" element={<Confirmation />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<AdminRoot />}>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}


