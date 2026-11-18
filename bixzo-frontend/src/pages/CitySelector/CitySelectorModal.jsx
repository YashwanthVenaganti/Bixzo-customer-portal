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
   VERTICAL (PORTRAIT) CITY POPUP
   mobile (xs) : full width minus 32px, height grows with content
   tablet / laptop (sm+) : 280px wide x 480px tall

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
          // NARROWER: 280px wide (was 300px)
          width: {
            xs: "calc(100vw - 32px) !important",
            sm: "280px !important",
          },
          maxWidth: "280px !important",
          minWidth: 0,

          // TALLER: at least 480px tall from tablet up (was auto height)
          height: "auto !important",
          minHeight: {
            xs: "0px !important",
            sm: "480px !important",
          },
          // never taller than the screen, scrolls inside if the screen is short
          maxHeight: "calc(100dvh - 32px) !important",

          margin: "16px !important",
          boxSizing: "border-box",
          borderRadius: {
            xs: "20px !important",
            sm: "22px !important",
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
          px: {
            xs: "18px !important",
            sm: "20px !important",
          },
          py: {
            xs: "20px !important",
            sm: "22px !important",
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          // spreads the 4 sections evenly down the tall card
          justifyContent: "space-between",
        }}
      >
        {/* Title & Subtitle */}
        <Box sx={{ width: "100%", textAlign: "center" }}>
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: { xs: "24px", sm: "22px" },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#171313",
              lineHeight: "105%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "uppercase",
              mb: "6px !important",
            }}
          >
            CHOOSE YOUR CITY
          </Typography>

          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "13px", sm: "12px" },
              fontWeight: 300,
              fontStyle: "normal",
              color: "#555555",
              lineHeight: "125%",
              letterSpacing: "0%",
              textAlign: "center",
              maxWidth: "330px",
              mx: "auto !important",
              mb: { xs: "14px !important", sm: "16px !important" },
            }}
          >
            Select your city to explore available locations and
            services in your area.
          </Typography>
        </Box>

      
        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "0.5fr 0.5fr",
            gap: "10px",
            mb: { xs: "14px !important", sm: "16px !important" },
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
                  width: "100%",
                  aspectRatio: "1 / 1",
                  minWidth: 0,
                  borderRadius: "10px",
                  border: isSelected
                    ? `1px solid ${burgundy}`
                    : "1px solid #E5E5E5",
                  background: isSelected
                    ? "radial-gradient(circle at center, #700016 0%, #3A000B 100%)"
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
                      left: "6px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      backgroundColor: "#C9FFC9",
                      borderRadius: "20px",
                      px: "7px !important",
                      py: "2.5px !important",
                      zIndex: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: "5px",
                        height: "5px",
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
                    width: { xs: "90px", sm: "90px" },
                    height: { xs: "90px", sm: "90px" },
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: "8px !important",
                  }}
                >
                  <Image
                    src={city.image}
                    alt={city.name}
                    width={90}
                    height={90}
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
                    fontSize: { xs: "16px", sm: "16px" },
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
            height: { xs: "40px", sm: "40px" },
            minHeight: "40px",
            flexShrink: 0,
            backgroundColor: burgundy,
            color: "#FFFFFF",
            borderRadius: "24px",
            fontFamily: "Delight, sans-serif",
            fontSize: { xs: "13px", sm: "13px" },
            fontWeight: 300,
            fontStyle: "normal",
            textTransform: "none",
            lineHeight: "100%",
            letterSpacing: "0%",
            boxShadow: "none",
            mb: { xs: "14px !important", sm: "14px !important" },
            "&:hover": {
              backgroundColor: burgundy,
              boxShadow: "none",
            },
          }}
        >
          Confirm Location
        </Button>

        {/* Note Box */}
        <Box
          sx={{
            width: "100%",
            flexShrink: 0,
            boxSizing: "border-box",
            border: "1px solid #E0E0E0",
            borderRadius: "11px",
            px: { xs: "12px !important", sm: "14px !important" },
            py: { xs: "10px !important", sm: "11px !important" },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              fontStyle: "normal",
              color: "#171313",
              lineHeight: "100%",
              letterSpacing: "0%",
              mb: "8px !important",
            }}
          >
            Note:
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              mb: "7px !important",
            }}
          >
            <CheckCircleIcon
              sx={{
                fontSize: "15px",
                color: burgundy,
                flexShrink: 0,
                mt: "1px !important",
              }}
            />

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                fontStyle: "normal",
                color: "#333333",
                lineHeight: "120%",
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
              gap: "8px",
            }}
          >
            <Box
              sx={{
                width: "15px",
                height: "15px",
                minWidth: "15px",
                borderRadius: "50%",
                backgroundColor: burgundy,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                mt: "2px !important",
              }}
            >
              <NotificationsNoneIcon
                sx={{
                  fontSize: "11px",
                  color: "#FFFFFF",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                fontStyle: "normal",
                color: "#333333",
                lineHeight: "120%",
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