"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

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
  MenuList,
  Collapse,
  Typography,
  Paper,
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
    name: "Bengaluru",
    image: "/Banglore.svg",
  },
  {
    name: "Chennai",
    image: "/Chennai.svg",
  },
  {
    name: "Hyderabad",
    image: "/Hyderabad.svg",
  },
];

const CITY_SELECTOR_WIDTH = "128px";

export default function Header() {
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [cityAnchor, setCityAnchor] = useState(null);

  // Desktop hover dropdown states
  const [cityHoverOpen, setCityHoverOpen] = useState(false);
  const [boxesHoverOpen, setBoxesHoverOpen] = useState(false);
  const cityCloseTimer = useRef(null);
  const boxesCloseTimer = useRef(null);

  const [mobileBoxesOpen, setMobileBoxesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerWidth < 900 ? 15 : 35;
      const scrolled = window.scrollY > threshold;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCity = localStorage.getItem("bixzo_selected_city");

      if (savedCity && cities.some((city) => city.name === savedCity)) {
        queueMicrotask(() => {
          setSelectedCity(savedCity);
        });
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

  useEffect(() => {
    return () => {
      if (cityCloseTimer.current) clearTimeout(cityCloseTimer.current);
      if (boxesCloseTimer.current) clearTimeout(boxesCloseTimer.current);
    };
  }, []);

  // Desktop City Hover Handlers
  const handleDesktopCityEnter = () => {
    if (cityCloseTimer.current) clearTimeout(cityCloseTimer.current);
    setBoxesHoverOpen(false);
    setCityHoverOpen(true);
  };

  const handleDesktopCityLeave = () => {
    cityCloseTimer.current = setTimeout(() => {
      setCityHoverOpen(false);
    }, 150);
  };

  // Desktop BIXZO Boxes Hover Handlers
  const handleDesktopBoxesEnter = () => {
    if (boxesCloseTimer.current) clearTimeout(boxesCloseTimer.current);
    setCityHoverOpen(false);
    setBoxesHoverOpen(true);
  };

  const handleDesktopBoxesLeave = () => {
    boxesCloseTimer.current = setTimeout(() => {
      setBoxesHoverOpen(false);
    }, 150);
  };

  // Close all desktop dropdowns immediately when moving to another nav item
  const closeAllDesktopDropdowns = () => {
    if (cityCloseTimer.current) clearTimeout(cityCloseTimer.current);
    if (boxesCloseTimer.current) clearTimeout(boxesCloseTimer.current);
    setCityHoverOpen(false);
    setBoxesHoverOpen(false);
  };

  const toggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setMobileOpen(false);
    setMobileBoxesOpen(false);
    setCityAnchor(null);
  };

  const handleMobileCityOpen = (event) => {
    setCityAnchor(event.currentTarget);
  };

  const handleMobileCityClose = () => {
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

    setCityHoverOpen(false);
    handleMobileCityClose();
  };

  const handleBoxCategorySelect = (href) => {
    setBoxesHoverOpen(false);
    router.push(href);
  };

  const selectedCityData =
    cities.find((city) => city.name === selectedCity) || cities[0];

  // Mobile Click Menu for City Selector
  const mobileCityMenu = (
    <Menu
      anchorEl={cityAnchor}
      open={Boolean(cityAnchor)}
      onClose={handleMobileCityClose}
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
          boxSizing: "border-box",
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
              gap: "10px !important",
              minHeight: "38px",
              px: "12px !important",
              py: "8px !important",
              color: "#000000",
              backgroundColor: "#FFFFFF",
              fontFamily: "Alga, serif",
              fontSize: "14.5px",
              fontWeight: 400,
              whiteSpace: "nowrap",

              "&.Mui-selected, &.Mui-selected:hover, &:hover": {
                backgroundColor: "#5A0111",
                color: "#FFFFFF",
              },

              "&:hover .city-dropdown-image, &.Mui-selected .city-dropdown-image":
              {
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
                width: "18px",
                height: "18px",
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
                fontSize: "14.5px",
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
        elevation={isScrolled ? 4 : 0}
        sx={{
          backgroundColor: "#5C1628",

          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "100%",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          height: isScrolled
            ? { xs: "52px", sm: "54px", md: "58px" }
            : { xs: "62px", md: "72px" },
          boxShadow: isScrolled
            ? "0 4px 20px rgba(0, 0, 0, 0.28)"
            : "none",
          transition: isScrolled
            ? "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
            : "height 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.08s ease",
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            minHeight: isScrolled
              ? {
                xs: "52px !important",
                sm: "54px !important",
                md: "58px !important",
              }
              : {
                xs: "62px !important",
                md: "72px !important",
              },
            height: isScrolled
              ? { xs: "52px", sm: "54px", md: "58px" }
              : { xs: "62px", md: "72px" },
            width: "100%",
            maxWidth: "1400px",
            mx: "auto",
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
            gap: { xs: 1, md: 1.5 },
            transition: isScrolled
              ? "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-height 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
              : "height 0.15s cubic-bezier(0.4, 0, 0.2, 1), min-height 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            href="/"
            onMouseEnter={closeAllDesktopDropdowns}
            sx={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            <Box
              sx={{
                width: isScrolled
                  ? { xs: "76px", sm: "82px", md: "88px" }
                  : { xs: "88px", md: "104px" },
                height: "auto",
                display: "flex",
                alignItems: "center",
                transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <Image
                src="/Logo.svg"
                alt="BIXZO"
                width={226}
                height={61}
                priority
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </Box>
          </Box>

          {/* Desktop City Selector (Hover Dropdown) */}


          <Box
            onMouseEnter={handleDesktopCityEnter}
            onMouseLeave={handleDesktopCityLeave}
            sx={{
              position: "relative",
              display: { xs: "none", md: "block" },
              flex: "0 0 auto",
              width: CITY_SELECTOR_WIDTH,
              minWidth: CITY_SELECTOR_WIDTH,
            }}
          >
            <Button
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "8px",
                width: `${CITY_SELECTOR_WIDTH} !important`,
                minWidth: `${CITY_SELECTOR_WIDTH} !important`,
                maxWidth: `${CITY_SELECTOR_WIDTH} !important`,
                height: isScrolled ? "32px" : "36px",
                color: "#FFFFFF",
                backgroundColor: "transparent !important",
                textTransform: "none",
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: "15.5px",
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: "0%",
                whiteSpace: "nowrap",
                px: "6px !important",
                overflow: "visible",
                transition: "height 0.25s cubic-bezier(0.4, 0, 0.2, 1)",

                "&:hover": {
                  backgroundColor: "transparent !important",
                },
              }}
            >
              <Box
                component="img"
                src={selectedCityData.image}
                alt={selectedCity}
                sx={{
                  width: isScrolled ? "18px" : "20px",
                  height: isScrolled ? "22px" : "26px",
                  objectFit: "contain",
                  display: "block",
                  flexShrink: 0,
                  filter: "brightness(0) invert(1)",
                  transition:
                    "width 0.25s cubic-bezier(0.4, 0, 0.2, 1), height 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />

              <Box
                component="span"
                sx={{
                  display: "block",
                  flex: 1,
                  minWidth: 0,
                  textAlign: "left",
                  whiteSpace: "nowrap",
                }}
              >
                {selectedCity}
              </Box>

              <KeyboardArrowDown
                sx={{
                  color: "#FFFFFF",
                  fontSize: "18px",
                  flexShrink: 0,
                  marginLeft: "auto !important",
                  transform: cityHoverOpen
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.25s ease",
                }}
              />
            </Button>

            {cityHoverOpen && (
              <Box
                sx={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  pt: "8px",
                  zIndex: 1300,
                  width: CITY_SELECTOR_WIDTH,
                }}
              >
                <Paper
                  elevation={4}
                  sx={{
                    width: CITY_SELECTOR_WIDTH,
                    minWidth: CITY_SELECTOR_WIDTH,
                    maxWidth: CITY_SELECTOR_WIDTH,
                    boxSizing: "border-box",
                    backgroundColor: "#FFFFFF !important",
                    borderRadius: "6px",
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.18)",
                    overflow: "hidden",
                    py: "4px",
                  }}
                >
                  <MenuList disablePadding autoFocusItem={false}>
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
                            gap: "10px !important",
                            minHeight: "38px",
                            px: "12px !important",
                            py: "8px !important",
                            color: "#000000 !important",
                            backgroundColor: "#FFFFFF !important",
                            fontFamily: "Alga, serif",
                            fontSize: "14.5px",
                            fontWeight: 400,
                            whiteSpace: "nowrap",
                            cursor: "pointer",

                            "&:hover": {
                              backgroundColor: "#5A0111 !important",
                              color: "#FFFFFF !important",
                            },

                            "&.Mui-selected": {
                              backgroundColor: "#FFFFFF !important",
                              color: "#000000 !important",
                            },

                            "&.Mui-selected:hover": {
                              backgroundColor: "#5A0111 !important",
                              color: "#FFFFFF !important",
                            },

                            "&:hover .city-dropdown-image": {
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
                              width: "18px",
                              height: "18px",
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
                              fontSize: "14.5px",
                              fontWeight: 400,
                            }}
                          >
                            {city.name}
                          </Box>
                        </MenuItem>
                      );
                    })}
                  </MenuList>
                </Paper>
              </Box>
            )}
          </Box>



          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              justifyContent: "center",
              gap: { lg: 2, xl: 3 },
              flex: 2,
            }}
          >
            {navigationLinks.map((item) => (
              <Box key={item.href}>
                {item.label === "BIXZO Boxes" ? (
                  <Box
                    onMouseEnter={handleDesktopBoxesEnter}
                    onMouseLeave={handleDesktopBoxesLeave}
                    sx={{
                      position: "relative",
                      width: { lg: "126px", xl: "132px" },
                      minWidth: { lg: "126px", xl: "132px" },
                      maxWidth: { lg: "126px", xl: "132px" },
                    }}
                  >
                    <Button
                      component={Link}
                      href={item.href}
                      onClick={() => setBoxesHoverOpen(false)}
                      sx={{
                        position: "relative",
                        width: "100%",
                        justifyContent: "flex-start",
                        padding: "5px 22px 5px 4px !important",
                        color: "#F5E6D0",
                        fontSize: "15.5px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontFamily: "Alga, serif",
                        lineHeight: 1,
                        letterSpacing: "0%",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        backgroundColor: "transparent",

                        "&:hover .boxes-label": {
                          background:
                            "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        },
                      }}
                    >
                      <Box
                        component="span"
                        className="boxes-label"
                        sx={{
                          ...(boxesHoverOpen && {
                            background:
                              "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }),
                        }}
                      >
                        BIXZO Boxes
                      </Box>

                      <KeyboardArrowDown
                        sx={{
                          color: "#FFFFFF",
                          fontSize: "18px",
                          position: "absolute",
                          left: "98px !important",
                          right: "auto !important",
                          marginLeft: "0px !important",
                          transform: boxesHoverOpen
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          transition: "transform 0.25s ease",
                        }}
                      />
                    </Button>

                    {/* Hover Dropdown Panel for BIXZO Boxes */}
                    {boxesHoverOpen && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          pt: "8px",
                          zIndex: 1300,
                        }}
                      >
                        <Paper
                          elevation={4}
                          sx={{
                            width: { lg: "136px", xl: "142px" },
                            minWidth: {
                              lg: "136px !important",
                              xl: "142px !important",
                            },
                            backgroundColor: "#FFFFFF",
                            borderRadius: "6px",
                            padding: "4px !important",
                            boxShadow: "0px 4px 15px rgba(0,0,0,0.18)",
                          }}
                        >
                          <MenuList disablePadding autoFocusItem={false}>
                            {boxCategories.map((category) => (
                              <MenuItem
                                key={category.label}
                                onClick={() =>
                                  handleBoxCategorySelect(category.href)
                                }
                                sx={{
                                  padding: "7px 12px !important",
                                  borderRadius: "4px",
                                  color: "#350006",
                                  fontFamily: "Alga, serif",
                                  fontSize: "14.5px",
                                  fontWeight: 400,

                                  "&:hover": {
                                    backgroundColor: "#5A0111 !important",
                                    color: "#FFFFFF !important",
                                  },
                                }}
                              >
                                {category.label}
                              </MenuItem>
                            ))}
                          </MenuList>
                        </Paper>
                      </Box>
                    )}
                  </Box>
                ) : (
                  <Button
                    component={Link}
                    href={item.href}
                    onMouseEnter={closeAllDesktopDropdowns}
                    sx={{
                      color: "#F5E6D0",
                      fontSize: "15.5px",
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

          <Box
            onMouseEnter={closeAllDesktopDropdowns}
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
                width: isScrolled ? "28px" : "30px",
                height: isScrolled ? "28px" : "30px",
                minWidth: isScrolled ? "28px" : "30px",
                padding: 0,
                color: "#F5E6D0",
                transition:
                  "width 0.25s cubic-bezier(0.4, 0, 0.2, 1), height 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",

                "&:hover": {
                  color: "#D9A441",
                },
              }}
            >
              <ShoppingCartOutlined
                sx={{
                  fontSize: isScrolled ? 16 : 17,
                  transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />
            </IconButton>

            <Button
              component={Link}
              href="/login"
              sx={{
                width: "92px",
                height: isScrolled ? "30px" : "34px",
                minWidth: "92px",
                padding: "0 !important",
                color: "#000000 !important",
                backgroundColor: "#FDF6F0",
                borderRadius: "44px",
                fontFamily: "Cormorant Garamond, serif",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "15.5px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                whiteSpace: "nowrap",
                transition:
                  "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease",

                "&:hover": {
                  backgroundColor: "#EADCC8",
                  color: "#000000 !important",
                },

                "& .MuiButton-startIcon, & .MuiButton-endIcon": {
                  color: "#000000 !important",
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  color: "#000000 !important",
                  fontFamily: "Cormorant Garamond, serif",
                  fontWeight: 500,
                  fontSize: "15.5px",
                  lineHeight: "100%",
                }}
              >
                Login
              </Box>
            </Button>

            <Button
              component={Link}
              href="/contact"
              variant="outlined"
              sx={{
                width: "92px",
                height: isScrolled ? "30px" : "34px",
                minWidth: "92px",
                padding: "0 !important",
                color: "#FFFFFF !important",
                backgroundColor: "transparent",
                border: "0.5px solid #FFFFFF",
                borderRadius: "44px",
                fontFamily: "Cormorant Garamond, serif",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: "15.5px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                whiteSpace: "nowrap",
                transition:
                  "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease, border-color 0.2s ease",

                "&:hover": {
                  color: "#FFFFFF !important",
                  backgroundColor: "rgba(255,255,255,0.12)",
                  border: "0.5px solid #FCD878",
                },
              }}
            >
              Call us
            </Button>
          </Box>


          <IconButton
            onClick={toggleDrawer}
            aria-label="Open navigation menu"
            sx={{
              display: { xs: "flex", lg: "none" },
              color: "#FFFFFF",
              padding: isScrolled ? "4px" : "8px",
              transition: "padding 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <MenuIcon
              sx={{
                fontSize: isScrolled ? "26px" : "28px",
                transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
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
            alignItems: "flex-start",
            px: {
              xs: "20px !important",
              sm: "32px !important",
            },
            pt: {
              xs: "16px !important",
              sm: "24px !important",
            },
            pb: {
              xs: "24px !important",
              sm: "32px !important",
            },
            backgroundColor: "#550011",
            color: "#FFFFFF",
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: "16px !important",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "20px", sm: "23px" },
                fontWeight: 400,
                letterSpacing: "1px",
                color: "#FFFFFF",
              }}
            >
              MENU
            </Typography>

            <IconButton
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              sx={{
                color: "#FFFFFF",
                width: 40,
                height: 40,
                border: "1px solid rgba(255,255,255,0.35)",
                borderRadius: "50%",

                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.12)",
                },
              }}
            >
              <CloseIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Box>

          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255,255,255,0.25)",
            }}
          />

          {/* Mobile City Selector */}
          <Box
            sx={{
              mt: "20px !important",
              mb: "20px !important",
              width: "100%",
              maxWidth: "260px",
            }}
          >
            <Button
              onClick={handleMobileCityOpen}
              sx={{
                justifyContent: "flex-start",
                width: "100%",
                height: "46px",
                px: "12px !important",
                color: "#FFFFFF",
                textTransform: "none",
                fontFamily: "Alga, serif",
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 400,
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: "6px",
              }}
            >
              <Box
                component="img"
                src={selectedCityData.image}
                alt={selectedCity}
                sx={{
                  width: "24px",
                  height: "24px",
                  objectFit: "contain",
                  mr: "12px !important",
                  flexShrink: 0,
                  filter: "brightness(0) invert(1)",
                }}
              />

              <Box
                component="span"
                sx={{
                  textAlign: "left",
                }}
              >
                {selectedCity}
              </Box>

              <KeyboardArrowDown
                sx={{
                  marginLeft: "auto !important",
                  color: "#FFFFFF",
                  fontSize: "24px",
                  flexShrink: 0,
                }}
              />
            </Button>

            {mobileCityMenu}
          </Box>

          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255,255,255,0.25)",
            }}
          />

          {/* Navigation Links */}
          <List
            disablePadding
            sx={{
              width: "100%",
              py: "10px !important",
            }}
          >
            {navigationLinks.map((item) => (
              <ListItem
                key={item.href}
                disablePadding
                sx={{
                  display: "block",
                  width: "100%",
                }}
              >
                {item.label === "BIXZO Boxes" ? (
                  <>
                    <ListItemButton
                      onClick={() =>
                        setMobileBoxesOpen((prev) => !prev)
                      }
                      sx={{
                        width: "100%",
                        minHeight: "54px",
                        px: "8px !important",
                        py: "8px !important",
                        justifyContent: "flex-start",
                        borderBottom:
                          "1px solid rgba(255,255,255,0.15)",
                        borderRadius: 0,
                        color: "#FFFFFF",

                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.08)",
                        },
                      }}
                    >
                      <ListItemText
                        primary="BIXZO Boxes"
                        sx={{
                          flexGrow: 1,
                          textAlign: "left",
                          m: "0 !important",
                        }}
                        primaryTypographyProps={{
                          fontSize: { xs: "17px", sm: "19px" },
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
                          transition: "transform 0.25s ease",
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
                          py: "6px !important",
                          pl: "18px !important",
                          backgroundColor: "rgba(255,255,255,0.07)",
                          borderLeft:
                            "2px solid rgba(255,255,255,0.45)",
                          ml: "8px !important",
                          boxSizing: "border-box",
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
                                minHeight: "42px",
                                px: "12px !important",
                                justifyContent: "flex-start",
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
                                sx={{
                                  textAlign: "left",
                                  m: "0 !important",
                                }}
                                primaryTypographyProps={{
                                  fontSize: {
                                    xs: "14px",
                                    sm: "16px",
                                  },
                                  fontWeight: 400,
                                  fontFamily: "Alga, serif",
                                  color: "rgba(255,255,255,0.85)",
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
                      width: "100%",
                      minHeight: "54px",
                      px: "8px !important",
                      py: "8px !important",
                      justifyContent: "flex-start",
                      borderBottom:
                        "1px solid rgba(255,255,255,0.15)",
                      borderRadius: 0,
                      color: "#FFFFFF",

                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.08)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      sx={{
                        textAlign: "left",
                        m: "0 !important",
                      }}
                      primaryTypographyProps={{
                        fontSize: { xs: "17px", sm: "19px" },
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
              mt: "12px !important",
              borderColor: "rgba(255,255,255,0.25)",
            }}
          />

          {/* Action Buttons */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "stretch",
              justifyContent: "flex-start",
              gap: "12px !important",
              mt: "22px !important",
            }}
          >
            {/* Cart */}
            <Button
              component={Link}
              href="/cart"
              startIcon={<ShoppingCartOutlined />}
              onClick={closeDrawer}
              sx={{
                width: {
                  xs: "100% !important",
                  sm: "auto !important",
                },
                minHeight: "46px",
                px: "20px !important",
                py: "10px !important",
                justifyContent: "flex-start",
                color: "#FFFFFF",
                fontFamily: "Alga, serif",
                fontSize: "16px",
                fontWeight: 400,
                textTransform: "none",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "5px",

                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.12)",
                },
              }}
            >
              Cart
            </Button>

            {/* Login */}
            <Button
              component={Link}
              href="/login"
              onClick={closeDrawer}
              sx={{
                width: {
                  xs: "100% !important",
                  sm: "auto !important",
                },
                minHeight: "46px",
                px: "20px !important",
                py: "10px !important",
                justifyContent: "flex-start",
                color: "#FFFFFF",
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "5px",
                fontFamily: "Alga, serif",
                fontSize: "16px",
                fontWeight: 400,
                textTransform: "none",

                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              Login
            </Button>

            {/* Call Us */}
            <Button
              component={Link}
              href="/contact"
              onClick={closeDrawer}
              variant="outlined"
              sx={{
                width: {
                  xs: "100% !important",
                  sm: "auto !important",
                },
                minHeight: "46px",
                px: "20px !important",
                py: "10px !important",
                justifyContent: "flex-start",
                color: "#FFFFFF",
                borderColor: "#FFFFFF",
                borderRadius: "5px",
                fontFamily: "Alga, serif",
                fontSize: "16px",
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