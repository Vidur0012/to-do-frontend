import { Box } from "@mui/material";
import Sidebar from "../components/SideBar";
import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content / Routes */}
      <Box sx={{ flexGrow: 1 }}>
        <Box sx={{ p: 2 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
