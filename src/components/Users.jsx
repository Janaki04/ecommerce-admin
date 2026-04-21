import { useState,useEffect } from "react";
import {
  Box,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Typography,
  Paper,
  Chip
} from "@mui/material";

const mockUsers = [
  { id: 1, name: "John", status: "active" },
  { id: 2, name: "Alice", status: "blocked" },
  { id: 3, name: "David", status: "active" },
  { id: 4, name: "Sophia", status: "blocked" }
];

export default function Users() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [users, setUsers] = useState(mockUsers);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "blocked" : "active" }
          : u
      )
    );
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
    <Paper
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 4,
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        overflowX: "auto" 
      }}
    >
    
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", md: "center" },
          gap: 2,
          mb: 3
        }}
      >
        <Typography
          variant="h5"
          fontWeight="600"
          sx={{ textAlign: { xs: "center", md: "left" } }}
        >
          Users
        </Typography>
  
        <TextField
          placeholder="Search users..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth={true}
          sx={{ maxWidth: { md: 250 } }}
        />
      </Box>
  
    
      <Table sx={{ minWidth: 500 }}>
        <TableHead>
          <TableRow>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell align="center"><b>Action</b></TableCell>
          </TableRow>
        </TableHead>
  
        <TableBody>
          {filtered.map((user) => (
            <TableRow key={user.id} hover>
              <TableCell>{user.name}</TableCell>
  
              <TableCell>
                <Chip
                  label={user.status}
                  color={user.status === "active" ? "success" : "error"}
                  size="small"
                />
              </TableCell>
  
              <TableCell align="center">
                <Box
                  display="flex"
                  justifyContent="center"
                  flexDirection={{ xs: "column", sm: "row" }}
                  gap={1}
                >
                  <Button
                    variant="contained"
                    color={user.status === "active" ? "error" : "success"}
                    size="small"
                    onClick={() => toggleStatus(user.id)}
                  >
                    {user.status === "active" ? "Block" : "Unblock"}
                  </Button>
                </Box>
              </TableCell>
            </TableRow>
          ))}
  
          {filtered.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align="center">
                No users found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Paper>
  </Box>
  );
}
