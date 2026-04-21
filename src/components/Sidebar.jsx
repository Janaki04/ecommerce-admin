import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Drawer,
  useMediaQuery
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PaymentsIcon from "@mui/icons-material/Payments";
import SettingsIcon from "@mui/icons-material/Settings";

export default function Sidebar() {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [open, setOpen] = useState(false);

  const content = (
    <Box sx={sidebarWrapper}>
      <Box sx={logoSection}>
        <Typography variant="h6" fontWeight={700}>
          Ecomm
        </Typography>
      </Box>

      <Box sx={menuSection}>
        <NavItem to="/" icon={<DashboardIcon />} label="Dashboard" />
        <NavItem to="/users" icon={<PeopleIcon />} label="Users" />
        <NavItem to="/products" icon={<InventoryIcon />} label="Products" />
        <NavItem to="/orders" icon={<ShoppingCartIcon />} label="Orders" />
        <NavItem to="/payments" icon={<PaymentsIcon />} label="Payments" />
        <NavItem to="/settings" icon={<SettingsIcon />} label="Settings" />
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <>
        <IconButton
          onClick={() => setOpen(true)}
          sx={{ position: "fixed", top: 16, left: 16, zIndex: 1300 }}
        >
          <MenuIcon />
        </IconButton>

        <Drawer open={open} onClose={() => setOpen(false)}>
          {content}
        </Drawer>
      </>
    );
  }

  return content;
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink to={to} style={{ textDecoration: "none" }}>
      {({ isActive }) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.5,
            borderRadius: 2,
            mb: 1,
            cursor: "pointer",
            bgcolor: isActive ? "#eef2ff" : "transparent",
            color: isActive ? "#4f46e5" : "#475569",
            fontWeight: isActive ? 600 : 500,
            transition: "all 0.2s ease",
            '&:hover': {
              bgcolor: "#f1f5f9",
              color: "#1e293b"
            }
          }}
        >
          {icon}
          <Typography fontSize={14}>{label}</Typography>
        </Box>
      )}
    </NavLink>
  );
}

const sidebarWrapper = {
  width: 260,
  height: "100vh",
  bgcolor: "#ffffff",
  borderRight: "1px solid #eef2f7",
  display: "flex",
  flexDirection: "column",
  px: 2,
  py: 3
};

const logoSection = {
  px: 1,
  mb: 4
};

const menuSection = {
  flex: 1
};