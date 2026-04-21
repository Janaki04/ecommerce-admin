import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Grid,
  Snackbar,
  Alert
} from "@mui/material";

export default function Settings() {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [password, setPassword] = useState({ old: "", new: "" });
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState("");

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPassword({ ...password, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    setToast("Profile updated successfully");
  };

  const changePassword = () => {
    if (!password.old || !password.new) {
      setToast("Please fill all password fields");
      return;
    }
    setToast("Password changed successfully");
  };

  return (
    <Box sx={{ p: 4, bgcolor: darkMode ? "#1e1e1e" : "#f5f7fb", minHeight: "100vh" }}>
          <Grid container spacing={3} sx={{ display: "flex", justifyContent: "space-between",marginBottom:"2%" }}>
              <Grid item xs={12} >
                  <Typography variant="h5" fontWeight="600" mb={3} color={darkMode ? "white" : "black"}>
                      Settings
                  </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: "flex", justifyContent: "space-between" }}>
                  <FormControlLabel
                      control={
                          <Switch
                              checked={darkMode}
                              onChange={() => setDarkMode(!darkMode)}
                          />
                      }
                      label="Dark Mode"
                  />
              </Grid>
          </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" mb={2}>Profile</Typography>

            <TextField
              fullWidth
              label="Name"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              margin="normal"
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              margin="normal"
            />

            <Button variant="contained" sx={{ mt: 2 }} onClick={saveProfile}>
              Save
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" mb={2}>Change Password</Typography>

            <TextField
              fullWidth
              label="Old Password"
              name="old"
              type="password"
              value={password.old}
              onChange={handlePasswordChange}
              margin="normal"
            />

            <TextField
              fullWidth
              label="New Password"
              name="new"
              type="password"
              value={password.new}
              onChange={handlePasswordChange}
              margin="normal"
            />

            <Button variant="contained" sx={{ mt: 2 }} onClick={changePassword}>
              Update Password
            </Button>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={!!toast}
        autoHideDuration={3000}
        onClose={() => setToast("")}
      >
        <Alert severity="success" variant="filled">
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}
