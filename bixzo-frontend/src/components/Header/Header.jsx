"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AUTH_CHANGE_EVENT, getStoredAuthToken } from "@/api/axios";

import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Badge,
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
import { useCart } from "@/context/CartContext";

import {
  ShoppingCartOutlined,
  KeyboardArrowDown,
  Menu as MenuIcon,
  Close as CloseIcon,
  AccountCircleOutlined,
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
  { label: "Classic", href: "/boxes/classic" },
  // { label: "Curated Boxes", href: "/boxes/curated" },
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

const CITY_SELECTOR_WIDTH = "150px";

export default function Header() {
  const router = useRouter();
  const { totalItemsCount } = useCart();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [cityAnchor, setCityAnchor] = useState(null);

  const [cityHoverOpen, setCityHoverOpen] = useState(false);
  const [boxesHoverOpen, setBoxesHoverOpen] = useState(false);
  const cityCloseTimer = useRef(null);
  const boxesCloseTimer = useRef(null);

  const [mobileBoxesOpen, setMobileBoxesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(Boolean(getStoredAuthToken()));
      setAuthChecked(true);
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
    };
  }, []);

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
      } else {
        localStorage.setItem("bixzo_selected_city", "Hyderabad");
        window.dispatchEvent(
          new CustomEvent("bixzo_city_change", { detail: "Hyderabad" })
        );
      }

      const onCityChange = (e) => {
        if (e.detail && cities.some((city) => city.name === e.detail)) {
          setSelectedCity(e.detail);
        }
      };

      const onStorage = (e) => {
        if (
          e.key === "bixzo_selected_city" &&
          e.newValue &&
          cities.some((city) => city.name === e.newValue)
        ) {
          setSelectedCity(e.newValue);
        }
      };

      window.addEventListener("bixzo_city_change", onCityChange);
      window.addEventListener("storage", onStorage);

      return () => {
        window.removeEventListener("bixzo_city_change", onCityChange);
        window.removeEventListener("storage", onStorage);
      };
    }
  }, []);

  useEffect(() => {
    return () => {
      if (cityCloseTimer.current) clearTimeout(cityCloseTimer.current);
      if (boxesCloseTimer.current) clearTimeout(boxesCloseTimer.current);
    };
  }, []);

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

  const handleClientNavigate = (event, href, shouldCloseDrawer = false) => {
    if (
      event &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) {
      return;
    }
    if (event) {
      event.preventDefault();
    }
    closeAllDesktopDropdowns();
    if (shouldCloseDrawer) {
      closeDrawer();
    }
    router.push(href);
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
            ? { xs: "58px", sm: "62px", md: "70px" }
            : { xs: "70px", md: "100px" },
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
                  xs: "58px !important",
                  sm: "62px !important",
                  md: "70px !important",
                }
              : {
                  xs: "70px !important",
                  md: "100px !important",
                },
            height: isScrolled
              ? { xs: "58px", sm: "62px", md: "70px" }
              : { xs: "70px", md: "100px" },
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
            transition: isScrolled
              ? "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-height 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
              : "height 0.15s cubic-bezier(0.4, 0, 0.2, 1), min-height 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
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
                  ? { xs: "88px", sm: "94px", md: "104px" }
                  : { xs: "104px", md: "130px" },
                height: "auto",
                display: "flex",
                alignItems: "center",
                transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <Image
                src="/logo.jpeg"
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
              type="button"
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "12px",
                width: `${CITY_SELECTOR_WIDTH} !important`,
                minWidth: `${CITY_SELECTOR_WIDTH} !important`,
                maxWidth: `${CITY_SELECTOR_WIDTH} !important`,
                height: isScrolled ? "38px" : "44px",
                color: "#FFFFFF",
                backgroundColor: "transparent !important",
                textTransform: "none",
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: "18px",
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: "0%",
                whiteSpace: "nowrap",
                px: "8px !important",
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
                  width: isScrolled ? "22px" : "25px",
                  height: isScrolled ? "30px" : "35px",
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
                  fontSize: "20px",
                  flexShrink: 0,
                  marginLeft: "70px !important",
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
                            gap: "12px !important",
                            minHeight: "48px",
                            px: "16px !important",
                            py: "10px !important",
                            color: "#000000 !important",
                            backgroundColor: "#FFFFFF !important",
                            fontFamily: "Alga, serif",
                            fontSize: "18px",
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
                  </MenuList>
                </Paper>
              </Box>
            )}
          </Box>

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
                  <Box
                    onMouseEnter={handleDesktopBoxesEnter}
                    onMouseLeave={handleDesktopBoxesLeave}
                    sx={{
                      position: "relative",
                      width: { lg: "152px", xl: "160px" },
                      minWidth: { lg: "152px", xl: "160px" },
                      maxWidth: { lg: "152px", xl: "160px" },
                    }}
                  >
                    <Button
                      type="button"
                      onClick={(e) => handleClientNavigate(e, item.href)}
                      sx={{
                        position: "relative",
                        width: "100%",
                        justifyContent: "flex-start",
                        padding: "6px 28px 6px 4px !important",
                        color: "#F5E6D0",
                        fontSize: "18px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontFamily: "Alga, serif",
                        lineHeight: 1,
                        letterSpacing: "0%",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        backgroundColor: "transparent",

                        "&:hover": {
                          backgroundColor: "transparent",
                        },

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
                        onClick={(e) => {
                          e.stopPropagation();
                          setBoxesHoverOpen((prev) => !prev);
                        }}
                        sx={{
                          color: "#FFFFFF",
                          fontSize: "20px",
                          position: "absolute",
                          left: "120px !important",
                          right: "auto !important",
                          marginLeft: "0px !important",
                          transform: boxesHoverOpen
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          transition: "transform 0.25s ease",
                        }}
                      />
                    </Button>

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
                            width: { lg: "152px", xl: "160px" },
                            minWidth: {
                              lg: "152px !important",
                              xl: "160px !important",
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
                                  padding: "8px 12px !important",
                                  borderRadius: "4px",
                                  color: "#350006",
                                  fontFamily: "Alga, serif",
                                  fontSize: "16px",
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
                    type="button"
                    onClick={(e) => handleClientNavigate(e, item.href)}
                    onMouseEnter={closeAllDesktopDropdowns}
                    sx={{
                      color: "#F5E6D0",
                      fontSize: "18px",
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
              type="button"
              onClick={(e) => handleClientNavigate(e, "/cart")}
              aria-label="Shopping cart"
              sx={{
                width: isScrolled ? "40px" : "54px",
                height: isScrolled ? "40px" : "54px",
                minWidth: isScrolled ? "40px" : "54px",
                padding: 0,
                color: "#F5E6D0",
                transition:
                  "width 0.25s cubic-bezier(0.4, 0, 0.2, 1), height 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",

                "&:hover": {
                  color: "#D9A441",
                },
              }}
            >
              <Badge
                badgeContent={totalItemsCount}
                max={99}
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "#D9A441",
                    color: "#350006",
                    fontFamily: "'Source Serif 4', serif",
                    fontWeight: 700,
                    fontSize: "11px",
                    minWidth: "18px",
                    height: "18px",
                    padding: "0 5px",
                    border: "1.5px solid #5C1628",
                    top: "2px",
                    right: "2px",
                  },
                }}
              >
                <ShoppingCartOutlined
                  sx={{
                    fontSize: isScrolled ? 24 : 28,
                    transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              </Badge>
            </IconButton>

            {authChecked && isLoggedIn && (
              <IconButton
                type="button"
                onClick={(e) => handleClientNavigate(e, "/account")}
                aria-label="My account"
                title="My Account"
                sx={{
                  width: isScrolled ? "40px" : "48px",
                  height: isScrolled ? "40px" : "48px",
                  minWidth: isScrolled ? "40px" : "48px",
                  padding: 0,
                  color: "#F5E6D0",
                  transition:
                    "width 0.25s cubic-bezier(0.4, 0, 0.2, 1), height 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s ease",

                  "&:hover": {
                    color: "#D9A441",
                  },
                }}
              >
                <AccountCircleOutlined
                  sx={{
                    fontSize: isScrolled ? 25 : 29,
                    transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              </IconButton>
            )}

            {authChecked && !isLoggedIn && (
              <Button
                type="button"
                onClick={(e) => handleClientNavigate(e, "/login")}
                sx={{
                  width: "111px",
                  height: isScrolled ? "36px" : "40px",
                  minWidth: "111px",
                  padding: "0 !important",
                  color: "#000000 !important",
                  backgroundColor: "#FDF6F0",
                  borderRadius: "44px",
                  fontFamily: "Cormorant Garamond, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "18px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  transition:
                    "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease",

                  "&:hover": {
                    backgroundColor: "#FDF6F0",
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
                    fontWeight: 400,
                    fontSize: "18px",
                    lineHeight: "100%",
                  }}
                >
                  Login
                </Box>
              </Button>
            )}

            <Button
              type="button"
              onClick={(e) => handleClientNavigate(e, "/contact")}
              variant="outlined"
              sx={{
                width: "111px",
                height: isScrolled ? "36px" : "40px",
                minWidth: "111px",
                padding: "0 !important",
                color: "#FFFFFF !important",
                backgroundColor: "transparent",
                border: "0.5px solid #FFFFFF",
                borderRadius: "44px",
                fontFamily: "Cormorant Garamond, serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "18px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                whiteSpace: "nowrap",
                transition:
                  "height 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease, border-color 0.2s ease",

                "&:hover": {
                  color: "#FFFFFF !important",
                  backgroundColor: "transparent",
                  border: "0.5px solid #FFFFFF",
                },
              }}
            >
              Call us
            </Button>
          </Box>

          <Box
            sx={{
              display: { xs: "flex", lg: "none" },
              alignItems: "center",
              gap: "4px",
              flexShrink: 0,
            }}
          >
            <IconButton
              type="button"
              onClick={(e) => handleClientNavigate(e, "/cart")}
              aria-label="Shopping cart"
              sx={{
                display: { xs: "flex", sm: "none" },
                color: "#F5E6D0",
                padding: isScrolled ? "4px" : "8px",
                transition: "padding 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  color: "#D9A441",
                },
              }}
            >
              <Badge
                badgeContent={totalItemsCount}
                max={99}
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "#D9A441",
                    color: "#350006",
                    fontFamily: "'Source Serif 4', serif",
                    fontWeight: 700,
                    fontSize: "10px",
                    minWidth: "16px",
                    height: "16px",
                    padding: "0 4px",
                    border: "1.5px solid #5C1628",
                  },
                }}
              >
                <ShoppingCartOutlined
                  sx={{
                    fontSize: isScrolled ? "22px" : "24px",
                    transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              </Badge>
            </IconButton>

            {authChecked && isLoggedIn && (
              <IconButton
                type="button"
                onClick={(e) => handleClientNavigate(e, "/account")}
                aria-label="My account"
                title="My Account"
                sx={{
                  display: { xs: "flex", sm: "none" },
                  color: "#F5E6D0",
                  padding: isScrolled ? "4px" : "8px",
                  transition: "padding 0.25s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s ease",
                  "&:hover": {
                    color: "#D9A441",
                  },
                }}
              >
                <AccountCircleOutlined
                  sx={{
                    fontSize: isScrolled ? "23px" : "25px",
                    transition: "font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              </IconButton>
            )}

            <IconButton
              type="button"
              onClick={toggleDrawer}
              aria-label="Open navigation menu"
              sx={{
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
          </Box>
        </Toolbar>
      </AppBar>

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
                fontSize: { xs: "18px", sm: "20px" },
                fontWeight: 400,
                letterSpacing: "1px",
                color: "#FFFFFF",
              }}
            >
              MENU
            </Typography>

            <IconButton
              type="button"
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

          <Box
            sx={{
              mt: "20px !important",
              mb: "20px !important",
              width: "100%",
              maxWidth: "260px",
            }}
          >
            <Button
              type="button"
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
                  fontSize: "20px",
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
                          fontSize: { xs: "16px", sm: "18px" },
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
                              onClick={(e) =>
                                handleClientNavigate(e, category.href, true)
                              }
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
                    onClick={(e) =>
                      handleClientNavigate(e, item.href, true)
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
                      primary={item.label}
                      sx={{
                        textAlign: "left",
                        m: "0 !important",
                      }}
                      primaryTypographyProps={{
                        fontSize: { xs: "16px", sm: "18px" },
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
            <Button
              type="button"
              startIcon={
                <Badge
                  badgeContent={totalItemsCount}
                  max={99}
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: "#D9A441",
                      color: "#350006",
                      fontFamily: "'Source Serif 4', serif",
                      fontWeight: 700,
                      fontSize: "10px",
                      minWidth: "16px",
                      height: "16px",
                      padding: "0 4px",
                    },
                  }}
                >
                  <ShoppingCartOutlined />
                </Badge>
              }
              onClick={(e) => handleClientNavigate(e, "/cart", true)}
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

            {authChecked && isLoggedIn && (
              <Button
                type="button"
                startIcon={<AccountCircleOutlined />}
                onClick={(e) => handleClientNavigate(e, "/account", true)}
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
                My Account
              </Button>
            )}

            {authChecked && !isLoggedIn && (
              <Button
                type="button"
                onClick={(e) => handleClientNavigate(e, "/login", true)}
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
            )}

            <Button
              type="button"
              onClick={(e) => handleClientNavigate(e, "/contact", true)}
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