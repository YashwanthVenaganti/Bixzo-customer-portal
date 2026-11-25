
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { keyframes } from "@emotion/react";

const rotateDecoration = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;


const images = ["/home1.svg", "/home2.svg", "/home3.svg"];

export default function Section1() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        maxWidth: "100vw",
        height: {
          xs: "auto",
          sm: "auto",
          md: "calc(100svh - 80px)",
          lg: "calc(100svh - 80px)",
          xl: "calc(100svh - 80px)",
        },
        minHeight: {
          xs: "calc(100svh - 80px)",
          sm: "calc(100svh - 80px)",
          md: "calc(100svh - 80px)",
          lg: "calc(100svh - 80px)",
          xl: "calc(100svh - 80px)",
        },

        backgroundColor: "#4F1524",

        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "minmax(0, 1fr)",
          md: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
          lg: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
          xl: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
        },

        position: "relative",
        overflow: "hidden",
        mt: "80px !important",
        ml: "calc(50% - 50vw) !important",
        boxSizing: "border-box",
      }}
    >
      {/* LEFT SECTION - IMAGE SLIDER */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
            xs: "42svh",
            sm: "48svh",
            md: "100%",
            lg: "100%",
            xl: "100%",
          },
          minHeight: {
            xs: "280px",
            sm: "320px",
            md: 0,
            lg: 0,
            xl: 0,
          },
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Box
          component="img"
          src={images[activeImage]}
          alt={`BIXZO Snack Box ${activeImage + 1}`}
          sx={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* IMAGE SLIDER INDICATORS */}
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




      <Box
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          height: {
            xs: "auto",
            sm: "auto",
            md: "100%",
            lg: "100%",
            xl: "100%",
          },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          textAlign: "left",
          boxSizing: "border-box",
          px: {
            xs: "25px !important",
            sm: "35px !important",
            md: "30px !important",
            lg: "48px !important",
            xl: "60px !important",
          },
          py: {
            xs: "35px !important",
            sm: "40px !important",
            md: "0px !important",
            lg: "0px !important",
            xl: "0px !important",
          },
          overflow: "hidden",
        }}
      >
        {/* BOTTOM RIGHT ROTATING DECORATIVE IMAGE */}
        <Box
          component="img"
          src="/gold.png"
          alt=""
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: "600px",
            height: "300px",
            objectFit: "contain",
            right: "-250px",
            bottom: "-85px",
            transformOrigin: "center center",
            animation: `${rotateDecoration} 20s linear infinite`,
            opacity: 0.5,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* TOP DECORATIVE LINE */}
          <Box
            sx={{
              width: "44.5px",
              height: 0,
              borderTop: "4px solid #D7B791",
              opacity: 1,
              mb: "10px !important",
            }}
          />



          <Typography
            component="h1"
            sx={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              fontStyle: "normal",
              fontSize: {
                xs: "38px",
                sm: "50px",
                md: "58px",
                lg: "74px",
                xl: "74px",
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
            THAT LASTS.
          </Typography>




          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif",
              fontWeight: 300,
              fontStyle: "normal",
              fontSize: "16px",
              lineHeight: "130%",
              letterSpacing: "0%",
              color: "#FFFFFF",
              maxWidth: {
                xs: "340px",
                sm: "380px",
                md: "420px",
                lg: "460px",
                xl: "500px",
              },
              mt: "5px !important",
              mb: {
                xs: "35px !important",
                sm: "45px !important",
                md: "45px !important",
                lg: "70px !important",
                xl: "85px !important",
              },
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
              gap: "8px !important",
              width: "100%",
            }}
          >
            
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
                    backgroundColor: "#8B001B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}
                >
                  <ArrowForwardIcon
                    sx={{
                      fontSize: "14px",
                      color: "#FFFFFF !important",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </Box>
              }
              sx={{
                width: "315px !important",
                height: "54px !important",
                minWidth: "315px !important",
                minHeight: "54px !important",
                borderRadius: "44px",
                backgroundColor: "#F7F0E5",
                color: "#4F1524 !important",
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                justifyContent: "space-between",
                padding: "0px 16px !important",
                whiteSpace: "nowrap",
                transition:
                  "background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",

                "& .MuiButton-endIcon": {
                  marginLeft: "4px !important",
                  marginRight: "0px !important",
                },

                "&:hover": {
                  backgroundColor: "#EADCC8",
                  transform: "translateY(-3px)",
                  boxShadow: "0px 6px 18px rgba(0,0,0,0.18)",

                  "& .MuiButton-endIcon > div": {
                    backgroundColor: "#5C0015",
                  },

                  "& .MuiSvgIcon-root": {
                    transform: "translateX(2px)",
                  },
                },

                "&:active": {
                  transform: "translateY(-1px)",
                  boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
                },
              }}
            >
              Explore BIXZO Boxes
            </Button>

           
            <Button
              component={Link}
              href="/mixzo"
              endIcon={<ArrowForwardIcon />}
              variant="outlined"
              sx={{
                width: "315px",
                height: "54px",
                minWidth: "315px",
                minHeight: "54px",
                borderRadius: "44px",
                border: "0.7px solid rgba(255,255,255,0.65)",
                backgroundColor: "transparent",
                color: "#FFFFFF !important",
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                justifyContent: "space-between",
                padding: "0px 16px !important",
                whiteSpace: "nowrap",
                transition:
                  "background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",

                "& .MuiButton-endIcon": {
                  marginLeft: "4px !important",
                  marginRight: "0px !important",
                  transition: "transform 0.3s ease",
                },

                "& .MuiSvgIcon-root": {
                  fontSize: "16px",
                  color: "#FFFFFF !important",
                },

                "&:hover": {
                  border: "0.7px solid #D7B791",
                  backgroundColor: "rgba(215,183,145,0.12)",
                  color: "#FFFFFF !important",
                  transform: "translateY(-3px)",
                  boxShadow: "0px 6px 18px rgba(0,0,0,0.16)",

                  "& .MuiButton-endIcon": {
                    transform: "translateX(4px)",
                  },
                },

                "&:active": {
                  transform: "translateY(-1px)",
                  boxShadow: "0px 2px 8px rgba(0,0,0,0.12)",
                },
              }}
            >
              Build Your Own Box
            </Button>
          </Box>



        </Box>
      </Box>


    </Box>
  );
}
