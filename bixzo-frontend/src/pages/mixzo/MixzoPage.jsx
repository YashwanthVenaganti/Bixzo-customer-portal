

import React, { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import {
  Restaurant,
  LunchDining,
  BakeryDining,
  LocalPizza,
  LocalDrink,
  Icecream,
  Cookie,
  Fastfood,
  SetMeal,
  Spa,
} from "@mui/icons-material";
import { MixzoHero } from "@/components/Mixzo";


const DeleteOutlineIcon = ({ size = 20, color = "currentColor" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 7H20M10 11V17M14 11V17M5.5 7L6.5 20H17.5L18.5 7M9 7V4H15V7"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);





const categories = [
  { name: "Burgers", icon: <LunchDining /> },
  { name: "Sandwiches", icon: <Restaurant /> },
  { name: "Snacks", icon: <Cookie /> },
  { name: "Wraps & Rolls", icon: <SetMeal /> },
  { name: "Nachos", icon: <Fastfood /> },
  { name: "Mini Pizzas", icon: <LocalPizza /> },
  { name: "Pastas", icon: <Restaurant /> },
  { name: "Fresh Juices", icon: <LocalDrink /> },
  { name: "Chocolates", icon: <Cookie /> },
  { name: "Beverages", icon: <LocalDrink /> },
  { name: "Fruits", icon: <Spa /> },
  { name: "Dry Fruits & Nuts", icon: <Cookie /> },
  { name: "Donuts", icon: <BakeryDining /> },
  { name: "Glass Desserts", icon: <Icecream /> },
  { name: "Cupcakes & Muffins", icon: <BakeryDining /> },
  { name: "Makhanas & Healthy Snacks", icon: <Spa /> },
];


const products = [
  {
    id: 1,
    name: "Classic Veg Burger",
    category: "Burgers",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    id: 2,
    name: "Aloo Tikki Burger",
    category: "Burgers",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500",
  },
  {
    id: 3,
    name: "Classic Chicken Burger",
    category: "Burgers",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500",
  },
  {
    id: 4,
    name: "Paneer Sandwich",
    category: "Sandwiches",
    price: 109,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
  },
  {
    id: 5,
    name: "Grilled Veg Sandwich",
    category: "Sandwiches",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500",
  },
  {
    id: 6,
    name: "Corn Cheese Sandwich",
    category: "Sandwiches",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=500",
  },
  {
    id: 7,
    name: "Potato Smiles",
    category: "Snacks",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
  {
    id: 8,
    name: "Veg Nuggets",
    category: "Snacks",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
  },
  {
    id: 9,
    name: "Chicken Popcorn",
    category: "Snacks",
    price: 139,
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500",
  },
  {
    id: 10,
    name: "Peri Peri Wrap",
    category: "Wraps & Rolls",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500",
  },
  {
    id: 11,
    name: "Paneer Wrap",
    category: "Wraps & Rolls",
    price: 139,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
  },
  {
    id: 12,
    name: "Chicken Wrap",
    category: "Wraps & Rolls",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500",
  },
  {
    id: 13,
    name: "Cheese Nachos",
    category: "Nachos",
    price: 139,
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500",
  },
  {
    id: 14,
    name: "Loaded Veg Nachos",
    category: "Nachos",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500",
  },
  {
    id: 15,
    name: "Margherita Pizza",
    category: "Mini Pizzas",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500",
  },
  {
    id: 16,
    name: "Sweet Corn Pizza",
    category: "Mini Pizzas",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
  },
  {
    id: 17,
    name: "Red Sauce Pasta",
    category: "Pastas",
    price: 169,
    image:
      "https://images.unsplash.com/photo- pasta-placeholder",
  },
  {
    id: 18,
    name: "White Sauce Pasta",
    category: "Pastas",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
  },
  {
    id: 19,
    name: "Fresh Orange Juice",
    category: "Fresh Juices",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
  {
    id: 20,
    name: "Mixed Fruit Juice",
    category: "Fresh Juices",
    price: 139,
    image:
      "https://images.unsplash.com/photo-1546173159-315724a31696?w=500",
  },
  {
    id: 21,
    name: "Dairy Milk",
    category: "Chocolates",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1548907040-4d42c9b4f7e1?w=500",
  },
  {
    id: 22,
    name: "Premium Chocolates",
    category: "Chocolates",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=500",
  },
  {
    id: 23,
    name: "Mogu Mogu",
    category: "Beverages",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500",
  },
  {
    id: 24,
    name: "Coke",
    category: "Beverages",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500",
  },
  {
    id: 25,
    name: "Mixed Cut Fruits",
    category: "Fruits",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500",
  },
  {
    id: 26,
    name: "Apple",
    category: "Fruits",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },
  {
    id: 27,
    name: "Masala Nuts",
    category: "Dry Fruits & Nuts",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500",
  },
  {
    id: 28,
    name: "Salted Peanuts",
    category: "Dry Fruits & Nuts",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1567892737950-30c4db37cd89?w=500",
  },
  {
    id: 29,
    name: "Chocolate Donut",
    category: "Donuts",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500",
  },
  {
    id: 30,
    name: "Oreo Donut",
    category: "Donuts",
    price: 109,
    image:
      "https://images.unsplash.com/photo-1533910534207-90f31029a78e?w=500",
  },
  {
    id: 31,
    name: "Chocolate Mousse",
    category: "Glass Desserts",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
  {
    id: 32,
    name: "Lotus Biscoff",
    category: "Glass Desserts",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
  },
  {
    id: 33,
    name: "Mango Cupcake",
    category: "Cupcakes & Muffins",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500",
  },
  {
    id: 34,
    name: "Blueberry Muffin",
    category: "Cupcakes & Muffins",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500",
  },
  {
    id: 35,
    name: "Date Bites",
    category: "Makhanas & Healthy Snacks",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500",
  },
  {
    id: 36,
    name: "Protein Bars",
    category: "Makhanas & Healthy Snacks",
    price: 139,
    image:
      "https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=500",
  },
];

/* -------------------------------------------------------
   MIXZO BUILDER
------------------------------------------------------- */

function MixzoBuilder() {
  const [activeCategory, setActiveCategory] = useState("Burgers");
  const [search, setSearch] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        product.category === activeCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const addProduct = (product) => {
    if (selectedProducts.some((item) => item.id === product.id)) return;
    if (selectedProducts.length >= 6) return;

    setSelectedProducts((prev) => [...prev, product]);
  };

  const removeProduct = (productId) => {
    setSelectedProducts((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  const isSelected = (productId) =>
    selectedProducts.some((item) => item.id === productId);

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#FFF9F6",
        backgroundImage:
          "linear-gradient(135deg, #FFF9F6 0%, #FDF0E9 100%)",
        py: { xs: "12px !important", md: "16px !important" },
        px: { xs: "10px !important", sm: "16px !important" },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1500px !important",
          px: "0px !important",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "145px minmax(0, 1.5fr) minmax(270px, 1fr)",
              lg: "145px minmax(0, 1.5fr) minmax(300px, 1fr)",
            },
            gap: {
              xs: "12px",
              md: "12px",
              lg: "14px",
            },
            alignItems: "stretch",
          }}
        >
          {/* LEFT: CATEGORIES */}

          <Paper
            elevation={0}
            sx={{
              width: "100%",
              borderRadius: "14px",
              border: "1px solid #F0DED4",
              backgroundColor: "#FFF9F5",
              boxShadow: "0px 3px 12px rgba(85,0,17,0.08)",
              p: "12px !important",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "19px", md: "16px" },
                fontWeight: 400,
                color: "#550011",
                mb: "10px !important",
              }}
            >
              Categories
            </Typography>

            <Box
              sx={{
                display: {
                  xs: "grid",
                  md: "flex",
                },
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                },
                flexDirection: "column",
                gap: "5px",
              }}
            >
              {categories.map((category) => {
                const active = activeCategory === category.name;

                return (
                  <Button
                    key={category.name}
                    onClick={() => {
                      setActiveCategory(category.name);
                      setSearch("");
                    }}
                    startIcon={category.icon}
                    sx={{
                      width: "100%",
                      minWidth: 0,
                      minHeight: "24px",
                      justifyContent: "flex-start",
                      borderRadius: "7px",
                      px: "8px !important",
                      py: "5px !important",
                      backgroundColor: active ? "#700019" : "transparent",
                      color: active ? "#FFFFFF" : "#350006",
                      fontFamily: "Delight, sans-serif",
                      fontSize: "11px",
                      fontWeight: 400,
                      lineHeight: "110%",
                      textTransform: "none",
                      whiteSpace: "normal",
                      textAlign: "left",
                      "& .MuiButton-startIcon": {
                        mr: "7px !important",
                        ml: "0px !important",
                        "& svg": {
                          fontSize: "14px",
                        },
                      },
                      "&:hover": {
                        backgroundColor: active ? "#700019" : "#F7E6DF",
                      },
                    }}
                  >
                    {category.name}
                  </Button>
                );
              })}
            </Box>
          </Paper>

          {/* CENTRE: PRODUCT LIST */}

          <Paper
            elevation={0}
            sx={{
              width: "100%",
              minWidth: 0,
              borderRadius: "14px",
              border: "1px solid #F0DED4",
              backgroundColor: "#FFFBF8",
              boxShadow: "0px 3px 12px rgba(85,0,17,0.07)",
              p: {
                xs: "12px !important",
                sm: "14px !important",
              },
              boxSizing: "border-box",
            }}
          >
            {/* STEP HEADING */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#FCEDE5",
                borderRadius: "30px",
                px: "10px !important",
                py: "6px !important",
                mb: "9px !important",
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#700019",
                  color: "#FFFFFF",
                  borderRadius: "20px",
                  px: "13px !important",
                  py: "4px !important",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  whiteSpace: "nowrap",
                }}
              >
                Step 01
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "13px", sm: "15px" },
                  fontWeight: 400,
                  color: "#550011",
                }}
              >
                — Choose Your Snacks
              </Typography>
            </Box>

            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "23px", sm: "25px" },
                fontWeight: 400,
                color: "#700019",
                lineHeight: "100%",
              }}
            >
              Pick Your Favourites.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                color: "#350006",
                mt: "3px !important",
                mb: "10px !important",
              }}
            >
              Choose any 6 items from our MIXZO menu.
            </Typography>

            {/* SEARCH */}

            <TextField
              fullWidth
              size="small"
              placeholder="Search your favourites..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{ fontSize: "18px", color: "#550011" }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: "12px !important",
                "& .MuiOutlinedInput-root": {
                  height: "34px",
                  borderRadius: "30px",
                  backgroundColor: "#FFFBF8",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  "& fieldset": {
                    border: "1px solid #EBD5CA",
                  },
                  "&:hover fieldset": {
                    border: "1px solid #B77D7D",
                  },
                  "&.Mui-focused fieldset": {
                    border: "1px solid #700019",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: "7px 0px !important",
                },
              }}
            />

            {/* PRODUCTS */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                  lg: "repeat(4, minmax(0, 1fr))",
                },
                gap: {
                  xs: "8px",
                  sm: "9px",
                },
              }}
            >
              {filteredProducts.map((product) => {
                const selected = isSelected(product.id);
                const disabled =
                  selectedProducts.length >= 6 && !selected;

                return (
                  <Paper
                    key={product.id}
                    elevation={0}
                    sx={{
                      minWidth: 0,
                      borderRadius: "13px",
                      border: selected
                        ? "1px solid #700019"
                        : "1px solid #F0E0D7",
                      backgroundColor: selected ? "#F9E8E5" : "#FFFCFA",
                      boxShadow: "0px 2px 5px rgba(85,0,17,0.06)",
                      overflow: "hidden",
                      opacity: disabled ? 0.5 : 1,
                      transition: "all 0.2s ease",
                    }}
                  >
                    <Box
                      sx={{
                        height: {
                          xs: "75px",
                          sm: "82px",
                          md: "85px",
                        },
                        p: "5px !important",
                      }}
                    >
                      <Box
                        component="img"
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        sx={{
                          width: "100%",
                          height: "100%",
                          display: "block",
                          objectFit: "cover",
                          borderRadius: "10px",
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        px: "7px !important",
                        pt: "2px !important",
                        pb: "6px !important",
                        position: "relative",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: {
                            xs: "10px",
                            sm: "11px",
                          },
                          fontWeight: 500,
                          color: "#171313",
                          lineHeight: "115%",
                          minHeight: "24px",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {product.name}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "9px",
                          fontWeight: 400,
                          color: "#555555",
                          lineHeight: "100%",
                          mt: "3px !important",
                        }}
                      >
                        ₹{product.price} / pack
                      </Typography>

                      <Button
                        disabled={disabled}
                        onClick={() =>
                          selected
                            ? removeProduct(product.id)
                            : addProduct(product)
                        }
                        sx={{
                          position: "absolute",
                          right: "6px",
                          bottom: "5px",
                          width: "18px",
                          height: "18px",
                          minWidth: "18px",
                          p: "0px !important",
                          borderRadius: "50%",
                          backgroundColor: selected ? "#FFFFFF" : "#700019",
                          color: selected ? "#700019" : "#FFFFFF",
                          "&:hover": {
                            backgroundColor: selected ? "#FFFFFF" : "#550011",
                          },
                        }}
                      >
                        {selected ? (
                          <CloseIcon sx={{ fontSize: "13px" }} />
                        ) : (
                          <AddIcon sx={{ fontSize: "14px" }} />
                        )}
                      </Button>
                    </Box>
                  </Paper>
                );
              })}
            </Box>

            {filteredProducts.length === 0 && (
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Delight, sans-serif",
                  color: "#777777",
                  fontSize: "13px",
                  py: "30px !important",
                }}
              >
                No products found.
              </Typography>
            )}
          </Paper>

          {/* RIGHT: SELECTED PRODUCTS */}

          <Paper
            elevation={0}
            sx={{
              width: "100%",
              minWidth: 0,
              minHeight: { xs: "auto", md: "455px" },
              borderRadius: "14px",
              border: "1px solid #F0DED4",
              backgroundColor: "#FFFBF8",
              boxShadow: "0px 3px 12px rgba(85,0,17,0.07)",
              p: "14px !important",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* STEP HEADING */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#FCEDE5",
                borderRadius: "30px",
                px: "10px !important",
                py: "6px !important",
                mb: "12px !important",
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#700019",
                  color: "#FFFFFF",
                  borderRadius: "20px",
                  px: "13px !important",
                  py: "4px !important",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  whiteSpace: "nowrap",
                }}
              >
                Step 02
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "13px", sm: "15px" },
                  color: "#550011",
                }}
              >
                — Build Your Box
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "8px",
                mb: "5px !important",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "23px", sm: "25px" },
                  fontWeight: 400,
                  color: "#700019",
                }}
              >
                Your MIXZO
              </Typography>

              <Box
                sx={{
                  backgroundColor: "#F9DFD5",
                  borderRadius: "20px",
                  px: "12px !important",
                  py: "7px !important",
                  color: "#700019",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {selectedProducts.length} / 6 selected
              </Box>
            </Box>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                color: "#350006",
                mb: "20px !important",
              }}
            >
              Add 6 favourites to build your box.
            </Typography>

            {/* SIX EMPTY SLOTS */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: {
                  xs: "8px",
                  sm: "10px",
                },
                mb: "auto !important",
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => {
                const product = selectedProducts[index];

                return (
                  <Box
                    key={index}
                    sx={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      minWidth: 0,
                      position: "relative",
                      border: product
                        ? "1px solid #D8B3A9"
                        : "1px dashed #D97B83",
                      borderRadius: "14px",
                      backgroundColor: product ? "#FFF7F1" : "transparent",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    {product ? (
                      <>
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.name}
                          sx={{
                            width: "100%",
                            height: "65%",
                            objectFit: "cover",
                          }}
                        />

                        <Typography
                          sx={{
                            width: "100%",
                            textAlign: "center",
                            fontFamily: "Delight, sans-serif",
                            fontSize: {
                              xs: "9px",
                              sm: "10px",
                            },
                            color: "#550011",
                            px: "3px !important",
                            pt: "4px !important",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {product.name}
                        </Typography>

                        <Button
                          onClick={() => removeProduct(product.id)}
                          sx={{
                            position: "absolute",
                            top: "4px",
                            right: "4px",
                            minWidth: "20px",
                            width: "20px",
                            height: "20px",
                            p: "0px !important",
                            borderRadius: "50%",
                            backgroundColor: "#700019",
                            color: "#FFFFFF",
                            "&:hover": {
                              backgroundColor: "#550011",
                            },
                          }}
                        >
                          <CloseIcon sx={{ fontSize: "13px" }} />
                        </Button>
                      </>
                    ) : (
                      <AddIcon
                        sx={{
                          fontSize: {
                            xs: "22px",
                            sm: "25px",
                          },
                          color: "#700019",
                        }}
                      />
                    )}
                  </Box>
                );
              })}
            </Box>

            {selectedProducts.length === 6 && (
              <Alert
                severity="success"
                sx={{
                  mt: "12px !important",
                  mb: "10px !important",
                  fontFamily: "Delight, sans-serif",
                  fontSize: "11px",
                  borderRadius: "8px",
                }}
              >
                Your 6 favourites are selected.
              </Alert>
            )}

            {/* CONTINUE BUTTON */}

            <Button
              fullWidth
              disabled={selectedProducts.length !== 6}
              endIcon={<ArrowForwardIcon />}
              onClick={() => {
                console.log("Selected MIXZO products:", selectedProducts);
              }}
              sx={{
                height: {
                  xs: "42px",
                  sm: "45px",
                },
                minHeight: "42px",
                mt: "22px !important",
                p: "0px 16px !important",
                borderRadius: "30px",
                backgroundColor:
                  selectedProducts.length === 6 ? "#700019" : "#B98B91",
                color: "#FFFFFF",
                fontFamily: "Alga, serif",
                fontSize: {
                  xs: "16px",
                  sm: "18px",
                },
                fontWeight: 400,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#550011",
                  boxShadow: "none",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#B98B91",
                  color: "#FFFFFF",
                  opacity: 0.75,
                },
                "& .MuiButton-endIcon": {
                  ml: "8px !important",
                },
              }}
            >
              Continue
            </Button>

            <Button
              onClick={() => setSelectedProducts([])}
              startIcon={<DeleteOutlineIcon />}
              sx={{
                alignSelf: "center",
                mt: "7px !important",
                p: "3px 8px !important",
                color: "#8A6262",
                fontFamily: "Delight, sans-serif",
                fontSize: "10px",
                textTransform: "none",
              }}
            >
              Clear selection
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function MixzoPage() {
  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#FFF9F6",
        overflowX: "hidden",
      }}
    >
      <MixzoHero />
      <MixzoBuilder />
    </Box>
  );
}

