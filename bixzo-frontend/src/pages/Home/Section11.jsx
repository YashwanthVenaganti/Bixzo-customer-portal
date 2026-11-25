"use client";

import { Box, Typography, Button } from "@mui/material";

export default function Section11() {
  return (
    <Box
      sx={{
        width: "100% !important",
        minHeight: {
          xs: "auto",
          md: "570px",
        },
        height: {
          xs: "auto",
          md: "570px",
        },
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundColor: "#FBF0E1",
        backgroundImage: 'url("/section11.svg")',
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: {
          xs: "flex-start",
          md: "center",
        },
        px: {
          xs: "20px !important",
          sm: "28px !important",
          md: "28px !important",
        },
        py: {
          xs: "35px !important",
          md: "0px !important",
        },
      }}
    >
      {/* LEFT CONTENT */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,

          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >

        <Box
          sx={{
            width: "44.5px !important",
            height: "4px !important",
            minHeight: "4px !important",
            backgroundColor: "#4F1524 !important",
            opacity: "1 !important",
            mb: "6px !important",
          }}
        />


        <Typography
          component="h2"
          sx={{
            fontFamily: "'Cormorant Garamond', serif !important",
            fontWeight: "500 !important",
            fontStyle: "normal !important",
            fontSize: {
              xs: "40px !important",
              sm: "52px !important",
              md: "64px !important",
              lg: "64px !important",
            },
            lineHeight: "100% !important",
            letterSpacing: "0% !important",
            color: "#000000 !important",
            textTransform: "uppercase !important",
            width: "100% !important",
            mb: "10px !important",
          }}
        >
          LET’S CREATE
          <br />
          SOMETHING DELICIOUS.
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Source Serif 4', serif !important",
            fontWeight: "300 !important",
            fontStyle: "normal !important",
            fontSize: {
              xs: "13px !important",
              sm: "14px !important",
              md: "16px !important",
            },
            lineHeight: "100% !important",
            letterSpacing: "0% !important",
            color: "#5A5149 !important",
            width: "100% !important",
            mb: "18px !important",
          }}
        >
          Planning an event, gifting your team, or simply looking for the right
          BIXZO box?
        </Typography>


        <Box
          sx={{
            display: "flex !important",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            alignItems: "center !important",
            gap: "12px !important",
            width: "100% !important",
            mt: "20px !important",
          }}
        >
          {/* GET IN TOUCH */}
          <Button
            variant="contained"
            endIcon={
              <Box
                sx={{
                  position: "absolute !important",
                  right: "12px !important",
                  top: "50% !important",
                  transform: "translateY(-50%) !important",
                  width: "22px !important",
                  height: "22px !important",
                  minWidth: "22px !important",
                  borderRadius: "50% !important",
                  backgroundColor: "#F9EBD9 !important",
                  display: "flex !important",
                  alignItems: "center !important",
                  justifyContent: "center !important",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="#4F1524"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Box>
            }
            sx={{
              position: "relative !important",
              width: {
                xs: "100% !important",
                sm: "311px !important",
              },
              maxWidth: "311px !important",
              minWidth: {
                xs: "0 !important",
                sm: "311px !important",
              },
              height: "54px !important",
              minHeight: "54px !important",
              borderRadius: "44px !important",
              backgroundColor: "#4F1524 !important",
              color: "#FFFFFF !important",
              fontFamily: "'Cormorant Garamond', serif !important",
              fontWeight: "400 !important",
              fontSize: "18px !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textTransform: "none !important",
              boxShadow: "none !important",
              justifyContent: "flex-start !important",
              textAlign: "left !important",
              px: "24px !important",
              transition: "all 0.3s ease-in-out !important",

              "&:hover": {
                backgroundColor: "#6D2638 !important",
                boxShadow: "0 5px 15px rgba(79, 21, 36, 0.2) !important",
                transform: "translateY(-2px) !important",
              },

              "& .MuiButton-endIcon": {
                position: "absolute !important",
                right: "12px !important",
                top: "50% !important",
                transform: "translateY(-50%) !important",
                margin: "0 !important",
              },
            }}
          >
            Get In Touch
          </Button>

          {/* ENQUIRE FOR BULK ORDERS */}
          <Button
            variant="outlined"
            endIcon={
              <Box
                sx={{
                  position: "absolute !important",
                  right: "18px !important",
                  top: "50% !important",
                  transform: "translateY(-50%) !important",
                  display: "flex !important",
                  alignItems: "center !important",
                  justifyContent: "center !important",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="#4F1524"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Box>
            }
            sx={{
              position: "relative !important",
              width: {
                xs: "100% !important",
                sm: "311px !important",
              },
              maxWidth: "311px !important",
              minWidth: {
                xs: "0 !important",
                sm: "311px !important",
              },
              height: "54px !important",
              minHeight: "54px !important",
              borderRadius: "44px !important",
              border: "1px solid #A99B8C !important",
              color: "#4F1524 !important",
              fontFamily: "'Cormorant Garamond', serif !important",
              fontWeight: "400 !important",
              fontSize: "18px !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textTransform: "none !important",
              backgroundColor: "transparent !important",
              justifyContent: "flex-start !important",
              textAlign: "left !important",
              px: "24px !important",
              transition: "all 0.3s ease-in-out !important",

              "&:hover": {
                border: "1px solid #4F1524 !important",
                backgroundColor: "rgba(79, 21, 36, 0.06) !important",
                transform: "translateY(-2px) !important",
              },

              "& .MuiButton-endIcon": {
                position: "absolute !important",
                right: "18px !important",
                top: "50% !important",
                transform: "translateY(-50%) !important",
                margin: "0 !important",
              },
            }}
          >
            Enquire For Bulk Orders
          </Button>
        </Box>
      </Box>
    </Box>
  );
}