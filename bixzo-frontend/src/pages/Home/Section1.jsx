"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";


const images = [
  "/home1.svg",
  "/home2.svg",
  "/home3.svg",
];

export default function Section1() {
  const [activeImage, setActiveImage] = useState(0);

  // Auto-slide every 4 seconds (timer restarts when a dot is clicked)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeImage]);

  return (
    <Box
      sx={{
        width: "100%",

        backgroundImage: "url('/home.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        minHeight: {
          xs: "calc(100vh - 100px)",
          md: "650px",
        },
        height: "auto",
        py: {
          xs: "30px !important",
          sm: "35px !important",
          md: "40px !important",
        },
        mt: "80px !important",
      }}
    >
      {/* Background Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(35, 0, 5, 0.35)",
          zIndex: 0,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "40px !important",
          },
        }}
      >
        <Grid
          container
          alignItems="center"
          columnSpacing={{ xs: 0, md: 6 }}
          rowSpacing={{ xs: 4, md: 0 }}
        >
          {/* Image Carousel */}
          <Grid
            size={{ xs: 12, md: 4.5 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: "550px",
                position: "relative",
                overflow: "hidden",
                borderRadius: "0px",
              }}
            >
              {/* Carousel Image */}
              <Box
                component="img"
                src={images[activeImage]}
                alt={`BIXZO Snack Box ${activeImage + 1}`}
                sx={{
                  width: "100%",
                  height: {
                    xs: "280px",
                    sm: "380px",
                    md: "500px",
                  },
                  objectFit: "cover",
                  display: "block",
                  transition: "opacity 0.5s ease-in-out",
                }}
              />

              {/* Three Carousel Dots */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: "18px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  zIndex: 2,
                }}
              >
                {images.map((image, index) => (
                  <Box
                    key={image}
                    onClick={() => setActiveImage(index)}
                    sx={{
                      width: activeImage === index ? "7px" : "5px",
                      height: activeImage === index ? "7px" : "5px",
                      borderRadius: "50%",
                      backgroundColor:
                        activeImage === index
                          ? "#FFFFFF"
                          : "rgba(255,255,255,0.55)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Grid>


          <Grid
            size={{ xs: 12, md: 7.5 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              textAlign: "left",
              px: {
                xs: "15px !important",
                sm: "24px !important",
                md: "0px !important",
              },
            }}
          >

            <Typography
              component="h1"
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: {
                  xs: "48px",
                  sm: "72px",
                  md: "80px",
                },
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "uppercase",
                color: "#FFFFFF",
                mb: "5px !important",
              }}
            >
              CREATE
              <br />
              HAPPINESS
              <br />
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(180deg, #C78510 60.58%, #750015 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "inline-block",
                }}
              >
                THAT LASTS.
              </Box>
            </Typography>


            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "20px",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                maxWidth: {
                  xs: "340px",
                  md: "460px",
                },
                mt: "5px !important",
                mb: "85px !important",
              }}
            >
              Curated snack boxes made for little moments,
              big celebrations, thoughtful gifting and
              everything in between.
            </Typography>


            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "10px !important",
                width: "100%",
              }}
            >
              {/* Explore BIXZO Boxes */}
              <Button
                component={Link}
                href="/boxes"
                endIcon={
                  <Box
                    sx={{
                      width: "20px",
                      height: "20px",
                      minWidth: "20px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ArrowForwardIcon
                      sx={{
                        fontSize: "15px",
                        color: "#FFFFFF !important",
                      }}
                    />
                  </Box>
                }
                sx={{
                  width: "292px",
                  height: "54px",
                  minWidth: "292px",
                  minHeight: "54px",
                  borderRadius: "44px",
                  background:
                    "linear-gradient(85.16deg, #D1960F 0.42%, #750015 79.28%)",
                  color: "#FFFFFF !important",
                  fontFamily: "Alga, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "20px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "none",
                  justifyContent: "space-between",
                  padding: "0px 16px !important",
                  whiteSpace: "nowrap",
                  "& .MuiButton-endIcon": {
                    marginLeft: "4px !important",
                    marginRight: "0px !important",
                    color: "#FFFFFF !important",
                  },
                  "& .MuiSvgIcon-root": {
                    color: "#FFFFFF !important",
                  },
                  "&:hover": {
                    background:
                      "linear-gradient(85.16deg, #D1960F 0.42%, #750015 79.28%)",
                  },
                }}
              >
                Explore BIXZO Boxes
              </Button>

              {/* Build Your Own Box */}
              <Button
                component={Link}
                href="/mixzo"
                endIcon={<ArrowForwardIcon />}
                variant="outlined"
                sx={{
                  width: "292px",
                  height: "54px",
                  minWidth: "292px",
                  minHeight: "54px",
                  borderRadius: "44px",
                  border: "0.5px solid rgba(255,255,255,0.55)",
                  color: "#FFFFFF !important",
                  fontFamily: "Alga, serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "20px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "none",
                  justifyContent: "space-between",
                  padding: "0px 16px !important",
                  whiteSpace: "nowrap",
                  "& .MuiButton-endIcon": {
                    marginLeft: "4px !important",
                    marginRight: "0px !important",
                    color: "#FFFFFF !important",
                  },
                  "& .MuiSvgIcon-root": {
                    fontSize: "17px",
                    color: "#FFFFFF !important",
                  },
                  "&:hover": {
                    borderColor: "#E8C96E",
                    backgroundColor: "rgba(255,255,255,0.05)",
                  },
                }}
              >
                Build Your Own Box
              </Button>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}