import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <Box sx={layoutWrapper}>
      <Sidebar />
      <Box sx={mainContent}>
        <Header />
        <Box sx={contentArea}>
          <Outlet />
        </Box>

      </Box>
    </Box>
  );
}

const layoutWrapper = {
  display: "flex",
  height: "100vh",
  bgcolor: "#f8fafc",
};

const mainContent = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden", 
};

const contentArea = {
  flex: 1,
  p: { xs: 2, md: 3 },
  overflowY: "auto",
};