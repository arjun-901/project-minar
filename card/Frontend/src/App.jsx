import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Payment from "./pages/Payment/Payment";
import OrderHistory from "./pages/Customer/OrderHistory";
import HomePage from "./pages/Home";
import Navbar from "./pages/Navbar";

function AdminRoute({ children }) {
  const rawAuth = window.localStorage.getItem("cardcraft-auth");
  const authUser = rawAuth ? JSON.parse(rawAuth) : null;

  if (authUser?.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route path="/payment" element={<Payment />} />
        <Route path="/orders" element={<OrderHistory />} />
      </Routes>
    </BrowserRouter>
  );
}
