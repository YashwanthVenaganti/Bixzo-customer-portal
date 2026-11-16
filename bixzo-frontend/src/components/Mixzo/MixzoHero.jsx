
"use client";

import React from "react";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";


export default function MixzoHero({ onStartBuilding }) {
  return (
    <Box
      sx={{
        width: "100%",
        position: "relative",
        mt: { xs: "70px !important", md: "100px !important" },
        minHeight: {
          xs: "390px",
          sm: "430px",

        },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundImage: "url('/mixzo-header.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          maxWidth: "1440px",
          px: {
            xs: "22px !important",
            sm: "40px !important",
            md: "70px !important",
            lg: "100px !important",
          },
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            width: {
              xs: "100%",
              sm: "65%",
              md: "62%",
              lg: "58%",
            },
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            py: {
              xs: "35px !important",
              sm: "40px !important",
              md: "45px !important",
            },
          }}
        >

          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "15px",
                sm: "20px",
                md: "25px",
                lg: "27px",
              },
              fontWeight: 400,
              color: "#F5DDAA",
              lineHeight: "100%",
              letterSpacing: "0%",
              mb: "12px !important",
            }}
          >
            MIXZO — BUILD YOUR OWN BOX
          </Typography>


          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "38px",
                sm: "52px",
                md: "64px",
                lg: "74px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#FFF0CF",
              lineHeight: "100%",
              letterSpacing: "0%",
              whiteSpace: "normal",
              mb: "12px !important",
            }}
          >
            Your Box. Your Way.
          </Typography>


          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: {
                xs: "14px",
                sm: "16px",
                md: "19px",
                lg: "20px",
              },
              fontWeight: 400,
              color: "#F5E6D0",
              lineHeight: "135%",
              letterSpacing: "0%",
              maxWidth: {
                xs: "310px",
                sm: "420px",
                md: "510px",
              },
              mb: "20px !important",
            }}
          >
            Pick your favourites. Mix them your way.
            <br />
            Create a box that feels uniquely yours.
          </Typography>


          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1.2, sm: 1.5 }}
            sx={{
              width: "100%",
              alignItems: "flex-start",
              mb: "36px !important",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#FCE8C9",
                color: "#550011",
                borderRadius: "30px",
                px: "14px !important",
                py: "9px !important",
              }}
            >
              <CardGiftcardOutlinedIcon sx={{ fontSize: "22px" }} />
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: 500,
                  color: "#550011",
                  whiteSpace: "nowrap",
                  lineHeight: "100%",
                }}
              >
                6 favourites · 1 box · Your way
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#FCE8C9",
                color: "#550011",
                borderRadius: "30px",
                px: "14px !important",
                py: "9px !important",
              }}
            >
              <ShoppingCartOutlinedIcon sx={{ fontSize: "22px" }} />
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: 500,
                  color: "#550011",
                  whiteSpace: "nowrap",
                  lineHeight: "100%",
                }}
              >
                Minimum order: 10 boxes
              </Typography>
            </Box>
          </Stack>



        </Box>
      </Container>
    </Box>
  );
}
