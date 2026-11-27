
"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
} from "@mui/material";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";

export default function MixzoHero({ onStartBuilding }) {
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
          position: "relative",
          backgroundColor: "#4F1524",
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
        minHeight: {
          xs: "auto",
          md: "335px",
          lg: "400px",
        },
        overflow: "hidden",
      }}
    >
      {/* LEFT CONTENT - 60% */}
      <Box
        sx={{
          width: {
            xs: "100%",
            md: "60%",
          },
          minHeight: {
            xs: "310px",
            md: "335px",
            lg: "400px",
          },
          boxSizing: "border-box",
          backgroundColor: "#4F1524",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: {
            xs: "22px !important",
            sm: "40px !important",
            md: "35px !important",
            lg: "55px !important",
            xl: "75px !important",
          },
          py: {
            xs: "35px !important",
            sm: "40px !important",
            md: "30px !important",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              fontSize: "15px !important",
              background:
                "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              mb: "12px !important",
            }}
          >
            MIXZO - Build Your Own Box
          </Typography>


          <Typography
            sx={{
              width: "100%",
              fontFamily: "'Cormorant Garamond', serif !important",
              fontWeight: "400 !important",
              fontStyle: "normal !important",
              fontSize: { xs: "28px !important", sm: "34px !important", md: "54px !important" },
              color: "#FFFFFF",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textTransform: "uppercase",
              whiteSpace: {
                xs: "normal",
                sm: "nowrap",
              },
              mb: "20px !important",
            }}
          >
            Your Box. Your Way.
          </Typography>



          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "flex-start",
              gap: {
                xs: "12px !important",
                sm: "12px !important",
                md: "12px !important",
              },
            }}
          >
            {/* Favourites Badge */}
            <Box
              sx={{
                width: {
                  xs: "100%",
                  sm: "331px",
                },
                maxWidth: "331px",
                minWidth: 0,
                height: "48px",
                minHeight: "48px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "8px !important",
                px: "8px !important",
                borderRadius: "44px",
                backgroundColor: "#FDF6F0",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#4F1524",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <StarBorderOutlinedIcon
                  sx={{
                    fontSize: "20px",
                    color: "#FDF6F0",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif !important",
                  fontWeight: "400 !important",
                  fontStyle: "normal !important",
                  fontSize: "15px !important",
                  color: "#4F1524",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  whiteSpace: "nowrap",
                }}
              >
                6 favourites · 1 box · Your way
              </Typography>
            </Box>

            {/* Minimum Order Badge */}
            <Box
              sx={{
                width: {
                  xs: "100%",
                  sm: "331px",
                },
                maxWidth: "331px",
                minWidth: 0,
                height: "48px",
                minHeight: "48px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "8px !important",
                px: "8px !important",
                borderRadius: "44px",
                backgroundColor: "#FDF6F0",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#4F1524",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ShoppingBasketOutlinedIcon
                  sx={{
                    fontSize: "19px",
                    color: "#FDF6F0",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif !important",
                  fontWeight: "400 !important",
                  fontStyle: "normal !important",
                  fontSize: "15px !important",
                  color: "#4F1524",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  whiteSpace: "nowrap",
                }}
              >
                Minimum order: 10 boxes
              </Typography>
            </Box>
          </Stack>

        </Box>
      </Box>

      {/* RIGHT IMAGE - 40% */}
      <Box
        sx={{
          width: {
            xs: "100%",
            md: "40%",
          },
          height: {
            xs: "220px",
            sm: "260px",
            md: "335px",
            lg: "400px",
          },
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src="/mixzo.svg"
          alt="MIXZO Build Your Own Box"
          sx={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </Box>
      </Box>
    </Box>
  );
}
