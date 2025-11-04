import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import ProtectedRoute from "./ProtectedRoute";

const MainLayout = lazy(() => import("../layout/MainLayout"));
const Todos = lazy(() => import("../components/Todos"));
const Completed = lazy(() => import("../components/Completed"));
const DashBoard = lazy(() => import("../components/DashBoard"));

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Todos />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><DashBoard /></ProtectedRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
