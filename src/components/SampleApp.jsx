import {
  AppBar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";

const GET_API = "https://dummyjson.com/products";
const SAVE_API = "https://dummyjson.com/products/add";
const UPDATE_API = "https://dummyjson.com/products/";

function SampleApp() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories,setCategories]=useState([])
  const [formValues, setFormValues] = useState({
    title: "",
  });

  const resetData = () => {
    setFormValues({
      title: "",
    });
  };
  console.log("formValues", formValues);

  const editProduct = (product) => {
    setOpen(true);
    setFormValues(product);
  };

  // useEffect(()=>{
  //     try {
  //     fetch('https://dummyjson.com/products')
  //     .then(res=>res.json())
  //     .then(data=>setProducts(data.products))
  //     } catch (error) {
  //         console.log('error', error)
  //     }
  // },[])

  const fetchCategories=async()=>{
    try {
        const res= await axios.get("https://dummyjson.com/products/category-list")
        // console.log(res)
        setCategories(res?.data)
    } catch (error) {
        console.log('error',error)
    }
  }

  const handleSubmit = async () => {
    try {
      const payload = {
        title: formValues.title,
      };
      let res;
      if (formValues.id) {
        res = await axios.put(`${UPDATE_API}${formValues.id}`, payload);
      } else {
        res = await axios.post(SAVE_API, payload);
      }
      console.log("res", res.data.message);
    } catch (error) {
      console.log("error", error);
    }
  };

  const fetchApi = async () => {
    try {
      const res = await axios.get(GET_API);
      
      setProducts(res?.data?.products);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchApi();
    fetchCategories()
  }, []);

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "#00695f" }}>
        <Toolbar>
          <Typography variant="h4">My App</Typography>
        </Toolbar>
      </AppBar>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginRight: "20px",
        }}
      >
        <Button
          color="success"
          variant="contained"
          sx={{ marginTop: "30px" }}
          onClick={() => {
            setOpen(true);
          }}
        >
          Add product
        </Button>
      </Box>

      <Box
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <TableContainer component={Paper} sx={{ margin: "20px" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sl.No</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Edit</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>
                    <IconButton>
                      <EditIcon onClick={() => editProduct(product)}></EditIcon>
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <Dialog open={open} onClose={() => setOpen(false)}>
              <DialogTitle>Product Details</DialogTitle>
              <DialogContent>
                <Stack direction="column" spacing={2} sx={{ width: "400px" }}>
                  <TextField
                    variant="filled"
                    size="small"
                    label="Title"
                    value={formValues?.title || ""}
                  ></TextField>
                  <TextField
                    variant="filled"
                    size="small"
                    label="Description"
                    value={formValues?.description || ""}
                  ></TextField>
                  <TextField
                    variant="filled"
                    size="small"
                    label="Category"
                    value={formValues?.category||""}
                    select
                  >{
                    categories.map((category)=>(
                            
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                    ))
                  }
                  </TextField>
                  <TextField
                    variant="filled"
                    size="small"
                    label="Price"
                    value={formValues?.price || ""}
                  ></TextField>
                  <TextField
                    variant="filled"
                    size="small"
                    label="Brand"
                    value={formValues?.brand || ""}
                  ></TextField>
                </Stack>
              </DialogContent>
              <DialogActions>
                <Button
                  onClick={() => {
                    setOpen(false);
                    resetData();
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleSubmit}>
                  {formValues.id ? "Update" : "save"}
                </Button>
              </DialogActions>
            </Dialog>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default SampleApp;
