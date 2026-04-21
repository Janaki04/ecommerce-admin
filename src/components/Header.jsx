import React from "react";
import {
  Box,
  Typography,
  Avatar,
  useMediaQuery
} from "@mui/material";

export default function Navbar() {
  const isMobile = useMediaQuery("(max-width:900px)");

  return (
    <Box sx={navbarWrapper}>

 
      <Box sx={logoBox}>
{isMobile?null:

        <Typography variant="h6" fontWeight={700}>
          Admin
          </Typography>}
      </Box>


  
      <Box sx={rightSection}>
        <Box sx={profileBox}>
          <Avatar src="https://i.pravatar.cc/40" />
          <Box>
            <Typography fontSize={14} fontWeight={600}>
              John
            </Typography>
          </Box>
        </Box>

      </Box>
    </Box>
  );
}


const navbarWrapper = {
  height: 70,
  px: 3,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  bgcolor: "#ffffff",
  borderBottom: "1px solid #eef2f7",
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const logoBox = {
  display: "flex",
  alignItems: "center",
  minWidth: 180,
};

const searchBox = {
  flex: 1,
  maxWidth: 500,
  mx: 3,
  px: 2,
  py: 0.8,
  display: "flex",
  alignItems: "center",
  borderRadius: 2,
  bgcolor: "#f1f5f9",
};

const rightSection = {
  display: "flex",
  alignItems: "center",
  gap: 2,
};

const profileBox = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  px: 1,
  py: 0.5,
  borderRadius: 2,
  cursor: "pointer",
  "&:hover": {
    bgcolor: "#f8fafc",
  },
};