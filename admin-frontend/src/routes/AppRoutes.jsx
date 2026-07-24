import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../features/auth/Login";
import Dashboard from "../features/dashboard/Dashboard";
import Pages from "../features/pages/Pages";
import PageForm from "../features/pages/PageForm";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../components/layout/AdminLayout";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/pages/new" element={<PageForm />} />
          <Route path="/pages/:id/edit" element={<PageForm />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/pages" element={<Pages />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
