
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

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
        backgroundImage: "url('/home.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "minmax(0, 1fr)",
          md: "40% minmax(0, 60%)",
          lg: "42% minmax(0, 58%)",
          xl: "42% minmax(0, 58%)",
        },
        position: "relative",
        overflow: "hidden",
        mt: "80px !important",
        ml: "calc(50% - 50vw) !important",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(35, 0, 5, 0.35)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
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
          zIndex: 1,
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
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: "Alga, serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: {
              xs: "38px",
              sm: "50px",
              md: "58px",
              lg: "76px",
              xl: "88px",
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
              background:
                "linear-gradient(180deg, #C78510 10%, #750015 90%)",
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
            fontWeight: 100,
            fontStyle: "normal",
            fontSize: {
              xs: "13px",
              sm: "15px",
              md: "16px",
              lg: "19px",
              xl: "20px",
            },
            lineHeight: {
              xs: "155%",
              sm: "150%",
              md: "140%",
              lg: "130%",
              xl: "120%",
            },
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
            gap: "10px !important",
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
              width: {
                xs: "250px",
                sm: "270px",
                md: "275px",
                lg: "285px",
                xl: "292px",
              },
              height: {
                xs: "46px",
                sm: "48px",
                md: "50px",
                lg: "52px",
                xl: "54px",
              },
              minWidth: {
                xs: "250px",
                sm: "270px",
                md: "275px",
                lg: "285px",
                xl: "292px",
              },
              minHeight: {
                xs: "46px",
                sm: "48px",
                md: "50px",
                lg: "52px",
                xl: "54px",
              },
              borderRadius: "44px",
              background:
                "linear-gradient(85.16deg, #D1960F 10%, #750015 90%)",
              color: "#FFFFFF !important",
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "15px",
                sm: "16px",
                md: "17px",
                lg: "19px",
                xl: "20px",
              },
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

          <Button
            component={Link}
            href="/mixzo"
            endIcon={<ArrowForwardIcon />}
            variant="outlined"
            sx={{
              width: {
                xs: "250px",
                sm: "270px",
                md: "275px",
                lg: "285px",
                xl: "292px",
              },
              height: {
                xs: "46px",
                sm: "48px",
                md: "50px",
                lg: "52px",
                xl: "54px",
              },
              minWidth: {
                xs: "250px",
                sm: "270px",
                md: "275px",
                lg: "285px",
                xl: "292px",
              },
              minHeight: {
                xs: "46px",
                sm: "48px",
                md: "50px",
                lg: "52px",
                xl: "54px",
              },
              borderRadius: "44px",
              border: "0.5px solid rgba(255,255,255,0.55)",
              color: "#FFFFFF !important",
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "15px",
                sm: "16px",
                md: "17px",
                lg: "19px",
                xl: "20px",
              },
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
      </Box>
    </Box>
  );
}
