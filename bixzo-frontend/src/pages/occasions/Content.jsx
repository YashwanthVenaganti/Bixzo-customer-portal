"use client";

import React from "react";
import Link from "next/link";

import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
} from "@mui/material";

const occasions = [
  {
    title: "OFFICE MEETINGS",
    description: "Fresh snacks for better meetings.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&auto=format&fit=crop",
  },
  {
    title: "CORPORATE EVENTS",
    description: "Impress guests with thoughtful gifting.",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700&auto=format&fit=crop",
  },
  {
    title: "BIRTHDAY CELEBRATIONS",
    description: "Make the moment a little sweeter.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9deabad5?w=700&auto=format&fit=crop",
  },
  {
    title: "KIDS PARTIES",
    description: "Little boxes. Big smiles.",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&auto=format&fit=crop",
  },
  {
    title: "FESTIVALS",
    description: "Celebrate. Share. Unbox.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&auto=format&fit=crop",
  },
  {
    title: "RETURN GIFTS",
    description: "A delicious way to say thank you.",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700&auto=format&fit=crop",
  },
  {
    title: "CLIENT GIFTING",
    description: "Make every gesture memorable.",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700&auto=format&fit=crop",
  },
  {
    title: "EMPLOYEE GIFTING",
    description: "A little appreciation goes a long way.",
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=700&auto=format&fit=crop",
  },
  {
    title: "PERSONAL GIFTING",
    description: "A thoughtful surprise for someone special.",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700&auto=format&fit=crop",
  },
  {
    title: "DAILY OFFICE GIFTS",
    description: "A delicious way to brighten someone's day.",
    image:
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=700&auto=format&fit=crop",
  },
];

export default function OccasionsContent() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        py: {
          xs: "35px !important",
          sm: "45px !important",
          md: "55px !important",
        },
        px: {
          xs: "16px !important",
          sm: "20px !important",
          md: "30px !important",
        },
        // backgroundColor: "#FAF6F3",
        // backgroundImage: 'url("/Frame 606.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1400px",
          px: "0 !important",
        }}
      >
        {/* SECTION HEADING */}
        <Box
          sx={{
            textAlign: "center",
            px: { xs: "8px", sm: 0 },
            mb: {
              xs: "25px !important",
              md: "35px !important",
            },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "32px",
                sm: "48px",
                md: "62px",
                lg: "74px",
              },
              color: "#350006",
              fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "uppercase",
              mb: "8px !important",
            }}
          >
            MAKE EVERY OCCASION SPECIAL
          </Typography>

          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: {
                xs: "12px",
                sm: "13px",
                md: "16px",
              },
              color: "#000000",
              fontWeight: 300,
              lineHeight: "140%",
              maxWidth: "650px",
              mx: "auto",
            }}
          >
            Gift delicious food experiences to your loved ones and make every
            occasion extra special.
          </Typography>
        </Box>

        {/* OCCASION IMAGE CARDS */}
        <Grid
          container
          spacing={{
            xs: 2,
            sm: 1.5,
            md: 1.5,
          }}
        >
          {occasions.map((occasion) => (
            <Grid
              key={occasion.title}
              size={{ xs: 12, sm: 6, md: 3 }}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", sm: "330px" },
                  height: { xs: "340px", sm: "360px", md: "380px" },
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "12px",
                  backgroundColor: "#350006",
                  boxShadow: "0px 4px 35px 0px #CCCCCC40",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  transition: "all 0.35s ease",

                  "&:hover .occasion-image": {
                    transform: "scale(1.06)",
                  },

                  "&:hover .occasion-overlay": {
                    backgroundColor: "rgba(0,0,0,0.55)",
                  },

                  "&:hover .occasion-content": {
                    top: "50%",
                    bottom: "auto",
                    transform: "translate(-50%, -50%)",
                  },

                  "&:hover .occasion-title": {
                    color: "#FFFFFF",
                  },

                  "&:hover .occasion-description": {
                    color: "#FFFFFF",
                  },

                  "&:hover .occasion-button": {
                    backgroundColor: "#F1F1F1",
                    color: "#350006",
                    borderColor: "#F1F1F1",
                  },

                  "&:hover .occasion-button-icon": {
                    backgroundColor: "#350006",
                    color: "#FFFFFF",
                  },
                }}
              >
                {/* Background image */}
                <Box
                  component="img"
                  src={occasion.image}
                  alt={occasion.title}
                  className="occasion-image"
                  loading="lazy"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.5s ease",
                    zIndex: 0,
                  }}
                />

                {/* Image overlay */}
                <Box
                  className="occasion-overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.05) 100%)",
                    transition: "background-color 0.35s ease",
                    zIndex: 1,
                  }}
                />

                <Box
                  className="occasion-content"
                  sx={{
                    position: "absolute",
                    left: "50%",
                    bottom: "14px",
                    transform: "translateX(-50%)",
                    width: "90%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    zIndex: 2,
                    transition: "all 0.4s ease",
                  }}
                >
                  <Typography
                    className="occasion-title"
                    sx={{
                      fontFamily: "Alga, serif",
                      fontSize: { xs: "18px", sm: "19px", md: "20px" },
                      fontWeight: 400,
                      color: "#FFFFFF",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      textTransform: "uppercase",
                      mb: "8px !important",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {occasion.title}
                  </Typography>

                  <Typography
                    className="occasion-description"
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: { xs: "14px", sm: "15px", md: "16px" },
                      fontWeight: 300,
                      color: "rgba(255,255,255,0.85)",
                      lineHeight: "110%",
                      letterSpacing: "0%",
                      mb: "16px !important",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {occasion.description}
                  </Typography>

                  <Button
                    component={Link}
                    href="/boxes"
                    className="occasion-button"
                    variant="outlined"
                    sx={{
                      width: "100%",
                      maxWidth: "297px",
                      minWidth: 0,
                      height: { xs: "40px", md: "42px" },
                      minHeight: { xs: "40px", md: "42px" },
                      borderRadius: "44px",
                      border: "0.5px solid #FFFFFF",
                      backgroundColor: "transparent",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: "12px !important",
                      textTransform: "none",
                      fontFamily: "Delight, sans-serif",
                      fontSize: { xs: "12.5px", md: "13px" },
                      fontWeight: 400,
                      transition: "all 0.3s ease",

                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        color: "#000000",
                        borderColor: "#F1F1F1",
                      },

                      "&:hover .occasion-button-icon": {
                        backgroundColor: "#350006",
                        color: "#FFFFFF",
                        transform: "rotate(-45deg)",
                      },
                    }}
                  >
                    Explore Boxes

                    <Box
                      component="span"
                      className="occasion-button-icon"
                      sx={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        backgroundColor: "#850015",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                        lineHeight: 1,
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                      }}
                    >
                      →
                    </Box>
                  </Button>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}