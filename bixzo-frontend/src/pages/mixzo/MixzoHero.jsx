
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
        width: "100%",
        position: "relative",
        mt: {
          xs: "70px !important",
          md: "100px !important",
        },
        minHeight: {
          xs: "390px",
          sm: "430px",
        },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundImage: "url('/mixzo-header.png')",
        backgroundSize: "cover",
        backgroundPosition: {
          xs: "65% center",
          sm: "center center",
        },
        backgroundRepeat: "no-repeat",

        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: {
            xs: "linear-gradient(90deg, rgba(48,0,9,0.95) 0%, rgba(48,0,9,0.78) 55%, rgba(48,0,9,0.15) 100%)",
            sm: "linear-gradient(90deg, rgba(48,0,9,0.55) 0%, rgba(48,0,9,0.15) 55%, transparent 100%)",
          },
          zIndex: 0,
        },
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
                sm: "17px",
                md: "19px",
                lg: "20px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              background: "linear-gradient(180deg, #FCD878 16.3%, #DCA745 86.96%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              lineHeight: "100%",
              letterSpacing: "0%",
              marginBottom: "12px !important",
            }}
          >
            MIXZO - Build Your Own Box
          </Typography>



          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "36px",
                sm: "48px",
                md: "62px",
                lg: "74px",
              },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#FFFFFF",
              lineHeight: "100%",
              letterSpacing: "0%",
              textTransform: "uppercase",
              whiteSpace: {
                xs: "normal",
                sm: "nowrap",
              },
              marginBottom: "18px !important",
            }}
          >
            Your Box. Your Way.
          </Typography>



          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={{
              xs: 1.2,
              sm: 1.5,
            }}
            sx={{
              width: "100%",
              alignItems: "flex-start",
              marginBottom: "36px !important",
            }}
          >
            {/* Favourites Badge */}
            <Box
              sx={{
                width: "100%",
                maxWidth: "331px",
                height: "48px !important",
                minHeight: "48px !important",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "12px !important",
                padding: "5px 7px !important",
                borderRadius: "44px !important",
                backgroundImage:
                  "url('/header.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                flexShrink: 0,
              }}
            >
              {/* Star Icon Circle */}
              <Box
                sx={{
                  width: "36px !important",
                  height: "36px !important",
                  minWidth: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(190, 35, 39, 0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <StarBorderOutlinedIcon
                  sx={{
                    fontSize: "23px",
                    color: "#F5DDAA",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: {
                    xs: "16px",
                    sm: "18px",
                    md: "20px",
                  },
                  fontWeight: 400,
                  fontStyle: "normal",
                  color: "#FFF0CF",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  whiteSpace: "nowrap",
                }}
              >
                6 favourites · 1 box · Your way
              </Typography>
            </Box>

            {/* Minimum Order Badge */}
            <Box
              sx={{
                width: "100%",
                maxWidth: "331px",
                height: "48px !important",
                minHeight: "48px !important",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "12px !important",
                padding: "5px 7px !important",
                borderRadius: "44px !important",
                backgroundImage:
                  "url('/header.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                flexShrink: 0,
              }}
            >
              {/* Shopping Basket Icon Circle */}
              <Box
                sx={{
                  width: "36px !important",
                  height: "36px !important",
                  minWidth: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(190, 35, 39, 0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ShoppingBasketOutlinedIcon
                  sx={{
                    fontSize: "22px",
                    color: "#F5DDAA",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: {
                    xs: "16px",
                    sm: "18px",
                    md: "20px",
                  },
                  fontWeight: 400,
                  fontStyle: "normal",
                  color: "#FFF0CF",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  whiteSpace: "nowrap",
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
