
"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

export default function BoxHero({
  title,
  subtitle,
  frontImage,
  frontImageAlt = "BIXZO box collection",
}) {
  return (
    <Box
      sx={{
        backgroundColor: "#5C1628",
        pt: {
          xs: "70px !important",
          md: "100px !important",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: {
            xs: "300px",
            sm: "350px",
            md: "399px",
          },
          position: "relative",
          overflow: "hidden",
          // backgroundImage: "url('/boxhero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: "#4F1524",
          color: "#FFFFFF",
        }}
      >
        {/* Foreground Image */}
        <Box
          component="img"
          src={frontImage}
          alt={frontImageAlt}
          sx={{
            position: "absolute",
            left: {
              xs: "25%",
              sm: "28%",
              md: "29.6%",
            },
            top: {
              xs: "20px",
              sm: "28px",
              md: "35px",
            },
            width: {
              xs: "75%",
              sm: "72%",
              md: "70.4%",
            },
            height: {
              xs: "calc(100% - 20px)",
              sm: "calc(100% - 28px)",
              md: "calc(100% - 35px)",
            },
            objectFit: "cover",
            objectPosition: "center",
            borderTopLeftRadius: {
              xs: "18px",
              md: "30px",
            },
            display: "block",
          }}
        />

        {/* Left Text Content */}
        <Box
          sx={{
            position: "absolute",
            zIndex: 2,
            left: {
              xs: "20px",
              sm: "30px",
              md: "50px",
            },
            top: "50%",
            transform: "translateY(-50%)",
            width: {
              xs: "38%",
              sm: "30%",
              md: "220px",
            },
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* Title */}
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "26px",
                sm: "34px",
                md: "42px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#FFFFFF",
              lineHeight: "100%",
              letterSpacing: "0%",
              textTransform: "uppercase",
              whiteSpace: "pre-line",
            }}
          >
            {title}
          </Typography>

          {/* Subtitle */}
          {subtitle && (
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: {
                  xs: "12px",
                  sm: "13.5px",
                  md: "15px",
                },
                fontWeight: 300,
                fontStyle: "normal",
                color: "#FFFFFF",
                lineHeight: "100%",
                letterSpacing: "0%",
                mt: {
                  xs: "6px",
                  md: "8px",
                },
                maxWidth: {
                  xs: "150px",
                  sm: "180px",
                  md: "200px",
                },
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}
