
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
          xs: "62px !important",
          md: "72px !important",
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
          md: "260px",
          lg: "295px",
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
            xs: "230px",
            md: "260px",
            lg: "295px",
          },
          boxSizing: "border-box",
          backgroundColor: "#4F1524",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: {
            xs: "20px !important",
            sm: "32px !important",
            md: "32px !important",
            lg: "48px !important",
            xl: "60px !important",
          },
          py: {
            xs: "26px !important",
            sm: "30px !important",
            md: "24px !important",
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
              fontSize: { xs: "13px !important", md: "15.5px !important" },
              background:
                "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              lineHeight: "110% !important",
              letterSpacing: "0% !important",
              mb: "10px !important",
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
              fontSize: {
                xs: "30px !important",
                sm: "38px !important",
                md: "44px !important",
              },
              color: "#FFFFFF",
              lineHeight: "105% !important",
              letterSpacing: "0% !important",
              textTransform: "uppercase",
              whiteSpace: {
                xs: "normal",
                sm: "nowrap",
              },
              mb: "16px !important",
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
                  sm: "260px",
                },
                maxWidth: "260px",
                minWidth: 0,
                height: "38px",
                minHeight: "38px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "8px !important",
                px: "6px !important",
                borderRadius: "44px",
                backgroundColor: "#FDF6F0",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: "26px",
                  height: "26px",
                  minWidth: "26px",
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
                    fontSize: "16px",
                    color: "#FDF6F0",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif !important",
                  fontWeight: "400 !important",
                  fontStyle: "normal !important",
                  fontSize: "14.5px !important",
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
                  sm: "250px",
                },
                maxWidth: "250px",
                minWidth: 0,
                height: "38px",
                minHeight: "38px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "8px !important",
                px: "6px !important",
                borderRadius: "44px",
                backgroundColor: "#FDF6F0",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: "26px",
                  height: "26px",
                  minWidth: "26px",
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
                    fontSize: "15px",
                    color: "#FDF6F0",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif !important",
                  fontWeight: "400 !important",
                  fontStyle: "normal !important",
                  fontSize: "14.5px !important",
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
            xs: "190px",
            sm: "220px",
            md: "260px",
            lg: "295px",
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
