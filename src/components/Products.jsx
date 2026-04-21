import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem
} from "@mui/material";

const categories = ["Electronics", "Clothing", "Food"];

export default function ProductManagement() {
  const [products, setProducts] = useState([
    {
        name: "Phone",
        price: "15000",
        category: "mobile",
        image: ""  
    }
  ]);
  const [open, setOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setForm({ ...form, image: url });
    }
  };

  const handleSubmit = () => {
    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = form;
      setProducts(updated);
    } else {
      setProducts([...products, form]);
    }

    setForm({ name: "", price: "", category: "", image: "" });
    setEditIndex(null);
    setOpen(false);
  };

  const handleEdit = (index) => {
    setForm(products[index]);
    setEditIndex(index);
    setOpen(true);
  };

  const handleDelete = (index) => {
    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Paper sx={{ p: 3, borderRadius: 4 }}>
        <Box sx={{
            display:"flex" ,justifyContent:"space-between"
        }} mb={3}>
          <Typography variant="h5">Products</Typography>
          <Button variant="contained" onClick={() => setOpen(true)}>
            Add Product
          </Button>
        </Box>

        <Grid container spacing={3}>
          {products.map((p, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ borderRadius: 3 }}>
                {p.image && (
                  <CardMedia component="img" height="140" image={p.image} />
                )}
                <CardContent>
                  <Typography fontWeight="bold">{p.name}</Typography>
                  <Typography>${p.price}</Typography>
                  <Typography variant="caption">{p.category}</Typography>

                  <Box mt={2} display="flex" gap={1}>
                    <Button size="small" onClick={() => handleEdit(i)}>
                      Edit
                    </Button>
                    <Button size="small" color="error" onClick={() => handleDelete(i)}>
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editIndex !== null ? "Edit" : "Add"} Product</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Price"
            name="price"
            value={form.price}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            select
            fullWidth
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            margin="normal"
          >
            {categories.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </TextField>

          <Button variant="outlined" component="label" sx={{ mt: 2 }}>
            Upload Image
            <input type="file" hidden onChange={handleImage} />
          </Button>

          {form.image && (
            <Box mt={2}>
              <img src={form.image} alt="preview" width="100%" />
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
