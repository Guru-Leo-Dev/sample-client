import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
export default function App() {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/auth" />}
        />
        <Route
          path="*"
          element={<Navigate to={token ? "/dashboard" : "/auth"} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
