"use client";

import React from "react";
import { Box, Container, Typography } from "@mui/material";

export default function OccasionsHero() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        mt: "100px !important",
      }}
    >
      <Box
        sx={{
          width: "100%",
          minHeight: {
            xs: "300px",
            sm: "360px",
            md: "420px",
            lg: "480px",
          },
          position: "relative",
          overflow: "hidden",
          borderRadius: "4px",
          backgroundImage: "url('/occasions-header.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            width: "100%",
            px: {
              xs: "18px !important",
              sm: "30px !important",
              md: "45px !important",
              lg: "55px !important",
            },
            position: "relative",
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              width: {
                xs: "65%",
                sm: "55%",
                md: "48%",
                lg: "43%",
              },
              position: "relative",
              zIndex: 2,
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: {
                  xs: "36px",
                  sm: "48px",
                  md: "66px",
                  lg: "76px",
                },
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                textTransform: "uppercase",
                mb: "10px !important",
              }}
            >
              MADE FOR
              <br />
              EVERY MOMENT.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontWeight: 400,
                fontSize: {
                  xs: "10px",
                  sm: "12px",
                  md: "13px",
                  lg: "14px",
                },
                lineHeight: "140%",
                color: "rgba(255,255,255,0.85)",
                maxWidth: "340px",
              }}
            >
              Thoughtfully curated boxes for every kind of celebration and
              occasion.
            </Typography>
          </Box>
        </Container>

        {/* Foreground image */}
        <Box
          component="img"
          src="/occasions.svg"
          alt="MIXZO gift box presented for a special occasion"
          sx={{
            position: "absolute",
            right: {
              xs: "-5%",
              sm: "0%",
              md: "2%",
              lg: "5%",
            },
            bottom: 0,
            width: {
              xs: "65%",
              sm: "58%",
              md: "55%",
              lg: "53%",
            },
            height: "100%",
            objectFit: "contain",
            objectPosition: "right bottom",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      </Box>
    </Box>
  );
}
