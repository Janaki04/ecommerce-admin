import React from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar
} from "@mui/material";
import {
  AttachMoney,
  ShoppingCart,
  TrendingUp,
  People
} from "@mui/icons-material";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);


const revenueData = {
  labels: ["Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue",
      data: [4000, 3000, 5000, 4000, 7000],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.15)",
      fill: true,
      tension: 0.5,
      pointRadius: 0
    }
  ]
};

const ordersData = {
  labels: ["Tue", "Wed", "Thu", "Fri", "Sat"],
  datasets: [
    {
      label: "Orders",
      data: [300, 450, 600, 400, 800],
      backgroundColor: "#8b5cf6",
      borderRadius: 8
    }
  ]
};


const StatCard = ({ title, value, icon, growth, color }) => (
  <Card
    sx={{
      borderRadius: 5,
      height: 180,
      width:230,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
      transition: "0.3s",
      '&:hover': { transform: "translateY(-6px)" }
    }}
  >
    <CardContent sx={{ width: "100%", p: 2 }}>
      <Box display="flex" justifyContent="center" alignItems="center" mb={1}>
        <Avatar sx={{ bgcolor: color, width: 40, height: 40 }}>{icon}</Avatar>
      </Box>

      <Typography variant="h6" fontWeight="bold" mb={0.5}>
        {value}
      </Typography>

      <Typography color="text.secondary" mb={1}>
        {title}
      </Typography>

      <Chip label={growth} color="success" size="small" />
    </CardContent>
  </Card>
);

export default function Dashboard() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ bgcolor: "#f5f7fb", minHeight: "100vh", p: 3,textAlign:"start !important" }}>

      
        <Box mb={4} >
          <Typography variant="h4" fontWeight="700"
           gutterBottom>
            Dashboard
          </Typography>
          <Typography color="text.secondary">
            Welcome back, here’s your business summary
          </Typography>
        </Box>

      
        <Grid container spacing={2} mb={4} 
       sx={{
      
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin:"2%",
        marginLeft:"0%"

        
      }}
       >
          {[ 
            { title: "Revenue", value: "$48,200", growth: "+12%", icon: <AttachMoney />, color: "#6366f1" },
            { title: "Orders", value: "1,245", growth: "+8%", icon: <ShoppingCart />, color: "#8b5cf6" },
            { title: "Sales", value: "980", growth: "+5%", icon: <TrendingUp />, color: "#22c55e" },
            { title: "Users", value: "850", growth: "+15%", icon: <People />, color: "#f59e0b" }
          ].map((item, i) => (
            <Grid item xs={12} sm={6} md={3} lg={4} key={i} display="flex" justifyContent="center">
              <StatCard {...item} />
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
     
          <Grid item xs={12} md={6} lg={4}>
            <Card sx={{ borderRadius: 5, height: 350, p: 2 }}>
              <CardContent sx={{ height: "100%", textAlign: "center" }}>
                <Typography variant="h6" mb={2}>
                  Revenue Overview
                </Typography>
                <Box height={260}>
                  <Line
                    data={revenueData}
                    options={{
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: {
                        x: { grid: { display: false } },
                        y: { grid: { color: "rgba(0,0,0,0.05)" } }
                      }
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <Card sx={{ borderRadius: 5, height: 350, p: 2 }}>
              <CardContent sx={{ height: "100%", textAlign: "center" }}>
                <Typography variant="h6" mb={2}>
                  Orders
                </Typography>
                <Box height={260}>
                  <Bar
                    data={ordersData}
                    options={{
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: {
                        x: { grid: { display: false } },
                        y: { grid: { color: "rgba(0,0,0,0.05)" } }
                      }
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

         
        </Grid>

      </Box>
    </Container>
  );
}
