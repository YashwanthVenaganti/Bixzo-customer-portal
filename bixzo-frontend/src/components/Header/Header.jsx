
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Menu,
  MenuItem,
  Collapse,
} from "@mui/material";

import {
  ShoppingCartOutlined,
  KeyboardArrowDown,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "BIXZO Boxes", href: "/boxes" },
  { label: "MIXZO - Build Your Own Box", href: "/mixzo" },
  { label: "Occasions", href: "/occasions" },
];

const boxCategories = [
  { label: "Kids", href: "/boxes/kids" },
  { label: "Healthy", href: "/boxes/healthy" },
  { label: "Premium", href: "/boxes/premium" },
  { label: "Normal", href: "/boxes/normal" },
];

const cities = [
  {
    name: "Hyderabad",
    image: "/Hyderabad.svg",
  },
  {
    name: "Chennai",
    image: "/Chennai.svg",
  },
];

const CITY_SELECTOR_WIDTH = "180px";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [cityAnchor, setCityAnchor] = useState(null);

  const [boxesAnchor, setBoxesAnchor] = useState(null);
  const [mobileBoxesOpen, setMobileBoxesOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("bixzo_selected_city");

      if (savedCity && cities.some((city) => city.name === savedCity)) {
        setSelectedCity(savedCity);
      }

      const onCityChange = (e) => {
        if (e.detail && cities.some((city) => city.name === e.detail)) {
          setSelectedCity(e.detail);
        }
      };

      window.addEventListener("bixzo_city_change", onCityChange);

      return () =>
        window.removeEventListener("bixzo_city_change", onCityChange);
    }
  }, []);

  const toggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setMobileOpen(false);
    setMobileBoxesOpen(false);
    setCityAnchor(null);
  };

  const handleCityOpen = (event) => {
    setCityAnchor(event.currentTarget);
  };

  const handleCityClose = () => {
    setCityAnchor(null);
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);

    if (typeof window !== "undefined") {
      localStorage.setItem("bixzo_selected_city", city);
      window.dispatchEvent(
        new CustomEvent("bixzo_city_change", {
          detail: city,
        })
      );
    }

    handleCityClose();
  };

  const handleBoxesOpen = (event) => {
    setBoxesAnchor(event.currentTarget);
  };

  const handleBoxesClose = () => {
    setBoxesAnchor(null);
  };

  const selectedCityData = cities.find(
    (city) => city.name === selectedCity
  ) || cities[0];

  const cityMenu = (
    <Menu
      anchorEl={cityAnchor}
      open={Boolean(cityAnchor)}
      onClose={handleCityClose}
      disableScrollLock
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      PaperProps={{
        sx: {
          mt: "8px !important",
          width: CITY_SELECTOR_WIDTH,
          minWidth: `${CITY_SELECTOR_WIDTH} !important`,
          maxWidth: `${CITY_SELECTOR_WIDTH} !important`,
          backgroundColor: "#FFFFFF",
          borderRadius: "6px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.18)",
          overflow: "hidden",
        },
      }}
    >
      {cities.map((city) => {
        const isSelected = selectedCity === city.name;

        return (
          <MenuItem
            key={city.name}
            selected={isSelected}
            onClick={() => handleCitySelect(city.name)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "12px !important",
              minHeight: "48px",
              px: "16px !important",
              py: "10px !important",
              color: "#000000",
              backgroundColor: "#FFFFFF",
              fontFamily: "Alga, serif",
              fontSize: "18px",
              fontWeight: 400,
              whiteSpace: "nowrap",

              "&.Mui-selected": {
                backgroundColor: "#5A0111",
                color: "#FFFFFF",
              },

              "&.Mui-selected:hover": {
                backgroundColor: "#5A0111",
                color: "#FFFFFF",
              },

              "&:hover": {
                backgroundColor: "#5A0111",
                color: "#FFFFFF",
              },

              "&:hover .city-dropdown-image": {
                filter: "brightness(0) invert(1)",
              },

              "&.Mui-selected .city-dropdown-image": {
                filter: "brightness(0) invert(1)",
              },
            }}
          >
            <Box
              component="img"
              className="city-dropdown-image"
              src={city.image}
              alt={city.name}
              sx={{
                width: "24px",
                height: "24px",
                objectFit: "contain",
                flexShrink: 0,
                filter: "brightness(0) saturate(100%)",
              }}
            />

            <Box
              component="span"
              sx={{
                color: "inherit",
                fontFamily: "Alga, serif",
                fontSize: "18px",
                fontWeight: 400,
              }}
            >
              {city.name}
            </Box>
          </MenuItem>
        );
      })}
    </Menu>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: "#350006",
          backgroundImage: "url('/header.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "100%",
          height: "100px",
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            minHeight: "100px !important",
            height: "100px",
            width: "100%",
            boxSizing: "border-box",
            paddingLeft: {
              xs: "16px !important",
              sm: "24px !important",
              md: "32px !important",
            },
            paddingRight: {
              xs: "16px !important",
              sm: "24px !important",
              md: "32px !important",
            },
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1, md: 2 },
          }}
        >
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            <Image
              src="/Logo.svg"
              alt="BIXZO"
              width={226}
              height={61}
              priority
              style={{
                width: "130px",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Desktop City Selector */}

          <Box
            sx={{
              display: { xs: "none", md: "block" },
              flex: "0 0 auto",
              width: CITY_SELECTOR_WIDTH,
              minWidth: CITY_SELECTOR_WIDTH,
            }}
          >
            <Button
              onClick={handleCityOpen}
              endIcon={<KeyboardArrowDown />}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "10px",
                width: `${CITY_SELECTOR_WIDTH} !important`,
                minWidth: `${CITY_SELECTOR_WIDTH} !important`,
                maxWidth: `${CITY_SELECTOR_WIDTH} !important`,
                height: "44px",
                color: "#FFFFFF",
                textTransform: "none",
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: "20px",
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: "0%",
                whiteSpace: "nowrap",
                px: "8px !important",
                overflow: "hidden",

                "& .MuiButton-endIcon": {
                  marginLeft: "auto !important",
                  color: "#FFFFFF",
                  flexShrink: 0,
                },

                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              <Box
                component="img"
                src={selectedCityData.image}
                alt={selectedCity}
                sx={{
                  width: "25px",
                  height: "35px",
                  objectFit: "contain",
                  display: "block",
                  flexShrink: 0,
                  filter: "brightness(0) invert(1)",
                }}
              />

              <Box
                component="span"
                sx={{
                  display: "block",
                  width: "92px",
                  minWidth: "92px",
                  textAlign: "left",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                {selectedCity}
              </Box>
            </Button>

            {cityMenu}
          </Box>

          {/* Desktop Navigation */}

          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              justifyContent: "center",
              gap: { lg: 2, xl: 2.5 },
              flex: 2,
            }}
          >
            {navigationLinks.map((item) => (
              <Box key={item.href}>
                {item.label === "BIXZO Boxes" ? (
                  <>
                    <Button
                      onClick={handleBoxesOpen}
                      endIcon={<KeyboardArrowDown />}
                      sx={{
                        color: "#F5E6D0",
                        fontSize: "20px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontFamily: "Alga, serif",
                        lineHeight: 1,
                        letterSpacing: "0%",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        minWidth: "auto",
                        px: 0.5,
                        background: "transparent",

                        "& .MuiButton-endIcon": {
                          color: "#FFFFFF",
                          marginLeft: "3px",
                        },

                        "&:hover": {
                          background:
                            "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        },
                      }}
                    >
                      BIXZO Boxes
                    </Button>

                    <Menu
                      anchorEl={boxesAnchor}
                      open={Boolean(boxesAnchor)}
                      onClose={handleBoxesClose}
                      disableScrollLock
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left",
                      }}
                      PaperProps={{
                        sx: {
                          mt: 1,
                          minWidth: "205px",
                          backgroundColor: "#FFFFFF",
                          borderRadius: "6px",
                          padding: "4px !important",
                          boxShadow: "0px 4px 15px rgba(0,0,0,0.18)",
                        },
                      }}
                    >
                      {boxCategories.map((category) => (
                        <MenuItem
                          key={category.label}
                          component={Link}
                          href={category.href}
                          onClick={handleBoxesClose}
                          sx={{
                            padding: "8px 12px !important",
                            borderRadius: "4px",
                            color: "#350006",
                            fontFamily: "Alga, serif",
                            fontSize: "17px",
                            fontWeight: 400,
                            "&:hover": {
                              backgroundColor: "#5A0111",
                              color: "#FFFFFF",
                            },
                          }}
                        >
                          {category.label}
                        </MenuItem>
                      ))}
                    </Menu>
                  </>
                ) : (
                  <Button
                    component={Link}
                    href={item.href}
                    sx={{
                      color: "#F5E6D0",
                      fontSize: "20px",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontFamily: "Alga, serif",
                      lineHeight: 1,
                      letterSpacing: "0%",
                      textTransform: "none",
                      whiteSpace: "nowrap",
                      minWidth: "auto",
                      px: 0.5,
                      background: "transparent",
                      "&:hover": {
                        background:
                          "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      },
                      "&.active": {
                        background:
                          "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                )}
              </Box>
            ))}
          </Box>

          {/* Desktop Actions */}

          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              gap: { sm: 1, md: 1.5 },
              flexShrink: 0,
            }}
          >
            <IconButton
              component={Link}
              href="/cart"
              aria-label="Shopping cart"
              sx={{
                width: "35px",
                height: "35px",
                minWidth: "35px",
                padding: 0,
                color: "#F5E6D0",
                "&:hover": {
                  color: "#D9A441",
                },
              }}
            >
              <ShoppingCartOutlined sx={{ fontSize: 19 }} />
            </IconButton>

            <Button
              component={Link}
              href="/login"
              sx={{
                width: "111px",
                height: "40px",
                minWidth: "111px",
                padding: 0,
                color: "#F5E6D0",
                backgroundColor: "#550313",
                borderRadius: "44px",
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "20px",
                lineHeight: 1,
                letterSpacing: "0%",
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": {
                  backgroundColor: "#751024",
                },
              }}
            >
              Login
            </Button>

            <Button
              component={Link}
              href="/contact"
              variant="outlined"
              sx={{
                width: "111px",
                height: "40px",
                minWidth: "111px",
                padding: 0,
                color: "#F5E6D0",
                backgroundColor: "transparent",
                border: "0.5px solid #FFAF34",
                borderRadius: "44px",
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "20px",
                lineHeight: 1,
                letterSpacing: "0%",
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": {
                  border: "0.5px solid #FFAF34",
                  backgroundColor: "rgba(255,175,52,0.08)",
                },
              }}
            >
              Call us
            </Button>
          </Box>

          {/* Mobile Menu Button */}

          <IconButton
            onClick={toggleDrawer}
            aria-label="Open navigation menu"
            sx={{
              display: { xs: "flex", lg: "none" },
              color: "#FFFFFF",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Navigation Drawer */}

      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={closeDrawer}
        ModalProps={{ disableScrollLock: true }}
        PaperProps={{
          sx: {
            width: "100%",
            maxHeight: "100vh",
            overflowY: "auto",
            backgroundColor: "#550011 !important",
            backgroundImage: "none !important",
            color: "#FFFFFF",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            px: { xs: 2, sm: 3 },
            pt: { xs: 2, sm: 2.5 },
            pb: { xs: 3, sm: 3.5 },
            backgroundColor: "#550011",
            color: "#FFFFFF",
          }}
        >
          {/* Drawer Header */}

          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              mb: 2,
            }}
          >
            <Image
              src="/Logo.svg"
              alt="BIXZO"
              width={226}
              height={61}
              priority
              style={{
                width: "clamp(105px, 30vw, 130px)",
                height: "auto",
                objectFit: "contain",
              }}
            />

            <IconButton
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              sx={{
                position: "absolute",
                right: 0,
                color: "#FFFFFF",
                width: { xs: 36, sm: 42 },
                height: { xs: 36, sm: 42 },
              }}
            >
              <CloseIcon sx={{ fontSize: { xs: 23, sm: 27 } }} />
            </IconButton>
          </Box>

          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255,255,255,0.3)",
            }}
          />

          {/* Mobile City Selector */}

          <Box
            sx={{
              mt: "16px !important",
              mb: "16px !important",
              width: CITY_SELECTOR_WIDTH,
              minWidth: CITY_SELECTOR_WIDTH,
            }}
          >
            <Button
              onClick={handleCityOpen}
              endIcon={<KeyboardArrowDown />}
              sx={{
                justifyContent: "flex-start",
                width: `${CITY_SELECTOR_WIDTH} !important`,
                minWidth: `${CITY_SELECTOR_WIDTH} !important`,
                maxWidth: `${CITY_SELECTOR_WIDTH} !important`,
                height: "44px",
                color: "#FFFFFF",
                textTransform: "none",
                fontFamily: "Alga, serif",
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                whiteSpace: "nowrap",
                px: "8px !important",

                "& .MuiButton-endIcon": {
                  marginLeft: "auto !important",
                  color: "#FFFFFF",
                },
              }}
            >
              <Box
                component="img"
                src={selectedCityData.image}
                alt={selectedCity}
                sx={{
                  width: "25px",
                  height: "25px",
                  objectFit: "contain",
                  mr: "10px !important",
                  flexShrink: 0,
                  filter: "brightness(0) invert(1)",
                }}
              />

              <Box
                component="span"
                sx={{
                  width: "92px",
                  minWidth: "92px",
                  textAlign: "left",
                  whiteSpace: "nowrap",
                }}
              >
                {selectedCity}
              </Box>
            </Button>

            {cityMenu}
          </Box>

          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255,255,255,0.3)",
            }}
          />

          {/* Mobile Navigation Links */}

          <List
            sx={{
              width: "100%",
              py: 1,
              color: "#FFFFFF",
            }}
          >
            {navigationLinks.map((item) => (
              <ListItem
                key={item.href}
                disablePadding
                sx={{
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#FFFFFF",
                }}
              >
                {item.label === "BIXZO Boxes" ? (
                  <>
                    <ListItemButton
                      onClick={() =>
                        setMobileBoxesOpen((prev) => !prev)
                      }
                      sx={{
                        justifyContent: "center",
                        textAlign: "center",
                        py: { xs: 1.2, sm: 1.5 },
                        borderRadius: "6px",
                        color: "#FFFFFF",
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.12)",
                        },
                      }}
                    >
                      <ListItemText
                        primary="BIXZO Boxes"
                        sx={{ textAlign: "center" }}
                        primaryTypographyProps={{
                          fontSize: {
                            xs: "16px",
                            sm: "18px",
                            md: "19px",
                          },
                          fontWeight: 400,
                          fontFamily: "Alga, serif",
                          color: "#FFFFFF",
                        }}
                      />

                      <KeyboardArrowDown
                        sx={{
                          color: "#FFFFFF",
                          transform: mobileBoxesOpen
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </ListItemButton>

                    <Collapse
                      in={mobileBoxesOpen}
                      timeout="auto"
                      unmountOnExit
                    >
                      <List
                        disablePadding
                        sx={{
                          width: "100%",
                          padding: "4px !important",
                          backgroundColor: "rgba(255,255,255,0.08)",
                          borderRadius: "6px",
                        }}
                      >
                        {boxCategories.map((category) => (
                          <ListItem
                            key={category.label}
                            disablePadding
                          >
                            <ListItemButton
                              component={Link}
                              href={category.href}
                              onClick={closeDrawer}
                              sx={{
                                justifyContent: "center",
                                textAlign: "center",
                                py: 1,
                                borderRadius: "4px",
                                color: "#FFFFFF",
                                "&:hover": {
                                  backgroundColor:
                                    "rgba(255,255,255,0.12)",
                                },
                              }}
                            >
                              <ListItemText
                                primary={category.label}
                                sx={{ textAlign: "center" }}
                                primaryTypographyProps={{
                                  fontSize: {
                                    xs: "14px",
                                    sm: "16px",
                                  },
                                  fontWeight: 400,
                                  fontFamily: "Alga, serif",
                                  color: "#FFFFFF",
                                }}
                              />
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    </Collapse>
                  </>
                ) : (
                  <ListItemButton
                    component={Link}
                    href={item.href}
                    onClick={closeDrawer}
                    sx={{
                      justifyContent: "center",
                      textAlign: "center",
                      py: { xs: 1.2, sm: 1.5 },
                      borderRadius: "6px",
                      color: "#FFFFFF",
                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.12)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      sx={{ textAlign: "center" }}
                      primaryTypographyProps={{
                        fontSize: {
                          xs: "16px",
                          sm: "18px",
                          md: "19px",
                        },
                        fontWeight: 400,
                        fontFamily: "Alga, serif",
                        color: "#FFFFFF",
                      }}
                    />
                  </ListItemButton>
                )}
              </ListItem>
            ))}
          </List>

          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255,255,255,0.3)",
            }}
          />

          {/* Mobile Actions */}

          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              mt: "20px !important",
            }}
          >
            <Button
              component={Link}
              href="/cart"
              startIcon={<ShoppingCartOutlined />}
              onClick={closeDrawer}
              sx={{
                width: { xs: "100%", sm: "auto" },
                minWidth: { sm: 110 },
                color: "#FFFFFF",
                fontFamily: "Alga, serif",
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                textTransform: "none",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "44px",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.12)",
                },
              }}
            >
              Cart
            </Button>

            <Button
              component={Link}
              href="/login"
              onClick={closeDrawer}
              sx={{
                width: { xs: "100%", sm: "auto" },
                minWidth: { sm: 110 },
                color: "#FFFFFF",
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "44px",
                fontFamily: "Alga, serif",
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              Login
            </Button>

            <Button
              component={Link}
              href="/contact"
              onClick={closeDrawer}
              variant="outlined"
              sx={{
                width: { xs: "100%", sm: "auto" },
                minWidth: { sm: 110 },
                color: "#FFFFFF",
                borderColor: "#FFFFFF",
                borderRadius: "44px",
                fontFamily: "Alga, serif",
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                textTransform: "none",
                "&:hover": {
                  borderColor: "#FFFFFF",
                  backgroundColor: "rgba(255,255,255,0.12)",
                },
              }}
            >
              Call us
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
