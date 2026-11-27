
"use client";

import React from "react";
import { Box, Container, Typography } from "@mui/material";

export default function OccasionsHero() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        backgroundColor: "#5C1628",
        pt: {
          xs: "62px !important",
          md: "72px !important",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          minHeight: {
            xs: "230px",
            sm: "270px",
            md: "305px",
            lg: "335px",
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
                lg: "50%",
              },
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Main Heading */}
            <Typography
              component="h1"
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontWeight: "400 !important",
                fontStyle: "normal !important",
                fontSize: {
                  xs: "28px",
                  sm: "36px",
                  md: "46px",
                  lg: "52px",
                },
                lineHeight: "105% !important",
                letterSpacing: "0% !important",
                color: "#FFFFFF",
                textTransform: "uppercase",
                mb: "10px !important",
              }}
            >
              MADE FOR
              <br />
              EVERY MOMENT.
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontWeight: "300 !important",
                fontStyle: "normal !important",
                fontSize: {
                  xs: "13px",
                  sm: "14px",
                  md: "14.5px",
                  lg: "14.5px",
                },
                lineHeight: "140% !important",
                letterSpacing: "0% !important",
                color: "rgba(255,255,255,0.85)",
                maxWidth: "340px",
              }}
            >
              Thoughtfully curated boxes for every kind of celebration and
              occasion.
            </Typography>
          </Box>
        </Container>

        {/* Foreground Image */}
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
