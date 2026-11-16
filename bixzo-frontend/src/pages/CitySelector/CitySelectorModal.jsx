"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  Fade,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

/* -------------------------------------------------------
   BREAKPOINTS USED IN THIS FILE
   xs : 0   - 599px   (mobile)
   sm : 600 - 899px   (large mobile / tablet)
   md : 900px +       (laptop / PC)  <- sizes UNCHANGED

   Every padding and margin value carries !important.
------------------------------------------------------- */

const burgundy = "#550011";

const CITIES = [
  {
    id: "Hyderabad",
    name: "Hyderabad",
    image: "/Hyderabad.svg",
  },
  {
    id: "Chennai",
    name: "Chennai",
    image: "/Chennai.svg",
  },
];

export default function CitySelectorModal({
  forceOpen = false,
  onClose,
}) {
  const [open, setOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Chennai");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedCity = localStorage.getItem("bixzo_selected_city");

    if (savedCity) {
      setSelectedCity(savedCity);
    }

    const hasChosen = localStorage.getItem("bixzo_city_chosen");

    if (!hasChosen || forceOpen) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 350);

      return () => clearTimeout(timer);
    }
  }, [forceOpen]);

  const handleSelectCity = (cityId) => {
    setSelectedCity(cityId);
  };

  const handleConfirm = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("bixzo_selected_city", selectedCity);
      localStorage.setItem("bixzo_city_chosen", "true");

      window.dispatchEvent(
        new CustomEvent("bixzo_city_change", {
          detail: selectedCity,
        })
      );
    }

    setOpen(false);

    if (onClose) {
      onClose(selectedCity);
    }
  };

  const handleClose = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("bixzo_city_chosen", "true");
    }

    setOpen(false);

    if (onClose) {
      onClose(selectedCity);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      TransitionComponent={Fade}
      transitionDuration={400}
      maxWidth={false}
      fullWidth={false}
      sx={{
        "& .MuiDialog-container": {
          alignItems: "center",
          justifyContent: "center",
        },
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(30, 0, 5, 0.72)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          },
        },
      }}
      PaperProps={{
        sx: {
          // width fits the screen on mobile, fixed 550px from tablet up
          width: {
            xs: "calc(100vw - 32px) !important",
            sm: "550px !important",
          },
          maxWidth: "550px !important",
          minWidth: 0,

          // height grows with content on mobile, 400px from tablet up.
          // maxHeight + scrolling keeps it inside short / landscape screens.
          height: {
            xs: "auto !important",
            sm: "400px !important",
          },
          minHeight: {
            xs: "0px !important",
            sm: "400px !important",
          },
          maxHeight: "calc(100dvh - 32px) !important",

          margin: "16px !important",
          boxSizing: "border-box",
          borderRadius: {
            xs: "20px !important",
            sm: "24px !important",
          },
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          boxShadow: "none",
        },
      }}
    >
      <DialogContent
        sx={{
          width: "100%",
          height: "auto",
          flex: "1 1 auto",
          boxSizing: "border-box",
          overflowY: "auto",
          p: {
            xs: "18px 14px !important",
            sm: "14px !important",
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontSize: { xs: "26px", sm: "32px", md: "36px" },
            fontWeight: 400,
            fontStyle: "normal",
            color: "#171313",
            lineHeight: "100%",
            letterSpacing: "0%",
            textAlign: "center",
            textTransform: "uppercase",
            mb: "7px !important",
          }}
        >
          CHOOSE YOUR CITY
        </Typography>

        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "13px", sm: "15px", md: "16px" },
            fontWeight: 300,
            fontStyle: "normal",
            color: "#555555",
            lineHeight: { xs: "130%", sm: "100%" },
            letterSpacing: "0%",
            textAlign: "center",
            maxWidth: "440px",
            mb: { xs: "18px !important", sm: "25px !important" },
          }}
        >
          Select your city to explore available locations and
          services in your area.
        </Typography>

        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: { xs: "8px", sm: "9px" },
            mb: { xs: "14px !important", sm: "18px !important" },
          }}
        >
          {CITIES.map((city) => {
            const isSelected = selectedCity === city.name;
            const isCurrentLocation = city.name === "Hyderabad";

            return (
              <Box
                key={city.id}
                onClick={() => handleSelectCity(city.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCity(city.name);
                  }
                }}
                sx={{
                  position: "relative",
                  height: { xs: "88px", sm: "95px" },
                  minWidth: 0,
                  borderRadius: "8px",
                  border: isSelected
                    ? `1px solid ${burgundy}`
                    : "1px solid #E5E5E5",
                  backgroundColor: isSelected
                    ? burgundy
                    : "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: burgundy,
                  },
                }}
              >
                {/* Current Location Badge */}
                {isCurrentLocation && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: "-8px",
                      left: "5px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      backgroundColor: "#C9FFC9",
                      borderRadius: "20px",
                      px: "7px !important",
                      py: "3px !important",
                      zIndex: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        backgroundColor: "#16A34A",
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "Delight, sans-serif",
                        fontSize: { xs: "8px", sm: "7px" },
                        fontWeight: 500,
                        color: "#164B20",
                        lineHeight: "100%",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Current Location
                    </Typography>
                  </Box>
                )}

                {/* City Image */}
                <Box
                  sx={{
                    width: { xs: "36px", sm: "42px" },
                    height: { xs: "37px", sm: "43px" },
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: "7px !important",
                  }}
                >
                  <Image
                    src={city.image}
                    alt={city.name}
                    width={42}
                    height={43}
                    priority
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      filter: isSelected
                        ? "brightness(0) invert(1)"
                        : "brightness(0)",
                      transition: "filter 0.2s ease",
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "16px", sm: "18px", md: "20px" },
                    fontWeight: 400,
                    fontStyle: "normal",
                    color: isSelected ? "#FFFFFF" : "#000000",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textAlign: "center",
                    transition: "color 0.2s ease",
                  }}
                >
                  {city.name}
                </Typography>
              </Box>
            );
          })}
        </Box>

        <Button
          onClick={handleConfirm}
          fullWidth
          variant="contained"
          sx={{
            height: { xs: "40px", sm: "34px" },
            minHeight: { xs: "40px", sm: "34px" },
            flexShrink: 0,
            backgroundColor: burgundy,
            color: "#FFFFFF",
            borderRadius: "22px",
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "13px", sm: "15px", md: "16px" },
            fontWeight: 300,
            fontStyle: "normal",
            textTransform: "none",
            lineHeight: "100%",
            letterSpacing: "0%",
            boxShadow: "none",
            mb: { xs: "14px !important", sm: "18px !important" },
            "&:hover": {
              backgroundColor: burgundy,
              boxShadow: "none",
            },
          }}
        >
          Confirm Location
        </Button>

        <Box
          sx={{
            width: "100%",
            flexShrink: 0,
            boxSizing: "border-box",
            border: "1px solid #E0E0E0",
            borderRadius: "11px",
            px: { xs: "10px !important", sm: "12px !important" },
            py: { xs: "10px !important", sm: "10px !important" },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "13px", sm: "15px", md: "16px" },
              fontWeight: 500,
              fontStyle: "normal",
              color: "#171313",
              lineHeight: "100%",
              letterSpacing: "0%",
              mb: { xs: "10px !important", sm: "12px !important" },
            }}
          >
            Note:
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "7px",
              mb: "9px !important",
            }}
          >
            <CheckCircleIcon
              sx={{
                fontSize: "14px",
                color: burgundy,
                flexShrink: 0,
              }}
            />

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13px", sm: "15px", md: "16px" },
                fontWeight: 400,
                fontStyle: "normal",
                color: "#333333",
                lineHeight: { xs: "130%", sm: "100%" },
                letterSpacing: "0%",
              }}
            >
              The BIXZO menu remains the same across both cities.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "7px",
            }}
          >
            <Box
              sx={{
                width: "16px",
                height: "16px",
                minWidth: "16px",
                borderRadius: "50%",
                backgroundColor: burgundy,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <NotificationsNoneIcon
                sx={{
                  fontSize: "14px",
                  color: "#FFFFFF",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13px", sm: "15px", md: "16px" },
                fontWeight: 400,
                fontStyle: "normal",
                color: "#333333",
                lineHeight: { xs: "130%", sm: "100%" },
                letterSpacing: "0%",
              }}
            >
              Pricing, product availability, delivery dates and
              available time slots may vary based on your selected city.
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}