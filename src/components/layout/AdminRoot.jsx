import { Outlet } from "react-router";
import { AuthProvider } from "../../context/AuthProvider.jsx";

export default function AdminRoot() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}
