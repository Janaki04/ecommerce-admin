import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  MenuItem,
  Chip,
  Grid,
  Snackbar,
  Alert,
  Skeleton
} from "@mui/material";

const fetchTransactions = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve([
          { id: 1, user: "John", amount: 120, status: "Success", date: "2024-06-01" },
          { id: 2, user: "Alice", amount: 80, status: "Pending", date: "2024-06-02" },
          { id: 3, user: "David", amount: 200, status: "Failed", date: "2024-06-03" }
        ]);
      } else {
        reject("Failed to fetch data");
      }
    }, 1200);
  });

const statusColors = {
  Success: "success",
  Pending: "warning",
  Failed: "error"
};

export default function Payments() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchTransactions()
      .then((res) => {
        setData(res);
        setToast("Data loaded successfully");
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = data.filter((t) => {
    const matchesSearch = t.user.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter ? t.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
    <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, overflowX: "auto" }}>
  
      {/* Header */}
      <Grid
        container
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        {/* Title */}
        <Grid item xs={12} md={6}>
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ textAlign: { xs: "center", md: "left" } }}
          >
            Transactions
          </Typography>
        </Grid>
  
        {/* Filter */}
        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Success">Success</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Failed">Failed</MenuItem>
          </TextField>
        </Grid>
      </Grid>
  
      {/* Loading */}
      {loading ? (
        <Box>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} height={40} sx={{ mb: 1 }} />
          ))}
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Table sx={{ minWidth: 600 }}>
          <TableHead>
            <TableRow>
              <TableCell><b>ID</b></TableCell>
              <TableCell><b>User</b></TableCell>
              <TableCell><b>Amount</b></TableCell>
              <TableCell><b>Date</b></TableCell>
              <TableCell><b>Status</b></TableCell>
            </TableRow>
          </TableHead>
  
          <TableBody>
            {filtered.map((t) => (
              <TableRow key={t.id} hover>
                <TableCell>#{t.id}</TableCell>
                <TableCell>{t.user}</TableCell>
                <TableCell>${t.amount}</TableCell>
                <TableCell>{t.date}</TableCell>
                <TableCell>
                  <Chip
                    label={t.status}
                    color={statusColors[t.status]}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
  
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No transactions found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </Paper>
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
