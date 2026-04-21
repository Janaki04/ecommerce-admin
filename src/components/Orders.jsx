import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";

const mockOrders = [
  { id: 1, customer: "John", total: 120, status: "Pending", items: ["Phone", "Case"] },
  { id: 2, customer: "Alice", total: 80, status: "Shipped", items: ["Shoes"] },
  { id: 3, customer: "David", total: 200, status: "Delivered", items: ["Laptop", "Mouse"] },
  { id: 4, customer: "John", total: 120, status: "Pending", items: ["Phone", "Case"] },
  { id: 5, customer: "Alice", total: 80, status: "Shipped", items: ["Shoes"] },
  { id: 6, customer: "David", total: 200, status: "Delivered", items: ["Laptop", "Mouse"] }
];

const statusColors = {
  Pending: "warning",
  Shipped: "info",
  Delivered: "success"
};

export default function Orders() {
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const updateStatus = (id) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;

        if (o.status === "Pending") return { ...o, status: "Shipped" };
        if (o.status === "Shipped") return { ...o, status: "Delivered" };
        return o;
      })
    );
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
          <Paper
              sx={{
                  p: { xs: 2, md: 3 },
                  borderRadius: 4,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                  overflowX: "auto"
              }}
          >
              <Typography
                  variant="h5"
                  fontWeight="600"
                  mb={3}
                  sx={{ textAlign: { xs: "center", md: "left" } }}
              >
                  Orders
              </Typography>

              <Table sx={{ minWidth: 600 }}>
                  <TableHead>
                      <TableRow>
                          <TableCell><b>ID</b></TableCell>
                          <TableCell><b>Customer</b></TableCell>
                          <TableCell><b>Total</b></TableCell>
                          <TableCell><b>Status</b></TableCell>
                          <TableCell align="center"><b>Actions</b></TableCell>
                      </TableRow>
                  </TableHead>

                  <TableBody>
                      {orders.map((order) => (
                          <TableRow key={order.id} hover>
                              <TableCell>#{order.id}</TableCell>
                              <TableCell>{order.customer}</TableCell>
                              <TableCell>${order.total}</TableCell>

                              <TableCell>
                                  <Chip
                                      label={order.status}
                                      color={statusColors[order.status]}
                                      size="small"
                                  />
                              </TableCell>

                              <TableCell align="center">
                                  <Box
                                      display="flex"
                                      flexDirection={{ xs: "column", sm: "row" }}
                                      justifyContent="center"
                                      alignItems="center"
                                      gap={1}
                                  >
                                      <Button
                                          size="small"
                                          variant="outlined"
                                          onClick={() => setSelectedOrder(order)}
                                      >
                                          View
                                      </Button>

                                      <Button
                                          size="small"
                                          variant="contained"
                                          onClick={() => updateStatus(order.id)}
                                          disabled={order.status === "Delivered"}
                                          sx={{marginLeft:"2px"}}
                                      >
                                          Update
                                      </Button>
                                  </Box>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </Paper>

      <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)} fullWidth>
        <DialogTitle>Order Details</DialogTitle>

        {selectedOrder && (
          <DialogContent>
            <Typography><b>Order ID:</b> #{selectedOrder.id}</Typography>
            <Typography><b>Customer:</b> {selectedOrder.customer}</Typography>
            <Typography><b>Total:</b> ${selectedOrder.total}</Typography>
            <Typography mt={2}><b>Items:</b></Typography>
            {selectedOrder.items.map((item, i) => (
              <Typography key={i}>• {item}</Typography>
            ))}
          </DialogContent>
        )}

        <DialogActions>
          <Button onClick={() => setSelectedOrder(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
