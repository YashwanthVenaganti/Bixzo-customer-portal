
'use client';

import { Box, Typography, Button } from "@mui/material";

export default function Section11() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "80vh",
        "@supports (min-height: 80svh)": {
          minHeight: "80svh",
        },
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",

        backgroundImage: `
                    linear-gradient(
                        90deg,
                        rgba(0,0,0,0.25) 0%,
                        rgba(0,0,0,0.02) 65%,
                        rgba(0,0,0,0.15) 100%
                    ),
                    url("/section11.svg")
                `,
        backgroundSize: "cover",
        backgroundPosition: {
          xs: "center center",
          md: "center",
        },
        backgroundRepeat: "no-repeat",

        px: {
          xs: "20px !important",
          sm: "28px !important",
          md: "0px !important",
        },
        pt: {
          xs: "150px !important",
          sm: "180px !important",
          md: "0px !important",
        },
        pb: {
          xs: "30px !important",
          sm: "35px !important",
          md: "0px !important",
        },
      }}
    >
      {/* LEFT CONTENT */}
      <Box
        sx={{
          position: {
            xs: "relative",
            md: "absolute",
          },
          left: {
            xs: "0px",
            md: "28px",
          },
          bottom: {
            xs: "auto",
            md: "22px",
          },
          top: "auto",
          pt: "0px !important",
          width: {
            xs: "100%",
            md: "auto",
          },
          zIndex: 2,
        }}
      >
        {/* BUTTONS */}
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
              md: "column",
            },
            alignItems: "flex-start",
            gap: {
              xs: "10px",
              md: "11px",
            },
          }}
        >
          <Button
            variant="contained"
            endIcon={
              <Box
                sx={{
                  position: "absolute",
                  right: "12px",
                  width: "22px",
                  height: "22px",
                  minWidth: "22px",
                  borderRadius: "50%",
                  backgroundColor: "#550011",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Box>
            }
            sx={{
              position: "relative",
              width: {
                xs: "100%",
                sm: "205px",
                md: "260px",
              },
              maxWidth: "260px",
              height: {
                xs: "46px",
                md: "54px",
              },
              borderRadius: "30px",
              backgroundColor: "#FFFFFF",
              color: "#000000",
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "18px",
                md: "20px",
              },
              lineHeight: "100%",
              letterSpacing: "0%",
              textTransform: "none",
              boxShadow: "none",
              justifyContent: "center",
              px: "12px !important",
              "&:hover": {
                backgroundColor: "#FFFFFF",
                boxShadow: "none",
              },
              "& .MuiButton-endIcon": {
                margin: "0px !important",
                marginTop: "-20px !important",
              },
            }}
          >
            Get in Touch
          </Button>

          <Button
            variant="outlined"
            sx={{
              width: {
                xs: "100%",
                sm: "205px",
                md: "260px",
              },
              maxWidth: "260px",
              height: {
                xs: "46px",
                md: "54px",
              },
              borderRadius: "30px",
              border: "1px solid rgba(255,255,255,0.4)",
              color: "#FFFFFF",
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: {
                xs: "17px",
                md: "20px",
              },
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "none",
              backgroundColor: "transparent",
              justifyContent: "center",
              padding: "4px !important",
              "&:hover": {
                border: "1px solid #FFFFFF",
                backgroundColor: "transparent",
              },
            }}
          >
            Enquire for Bulk Orders
          </Button>
        </Box>

        {/* HEADING */}
        <Typography
          component="h2"
          sx={{
            mt: {
              xs: "25px !important",
              sm: "30px !important",
              md: "40px !important",
            },
            mb: "20px !important",
            fontFamily: "Alga, serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: {
              xs: "34px",
              sm: "42px",
              md: "48px",
            },
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#FFFFFF",
            textTransform: "uppercase",
            maxWidth: {
              xs: "100%",
              sm: "420px",
              md: "600px",
            },
          }}
        >
          LET’S CREATE
          <br />
          SOMETHING DELICIOUS.
        </Typography>
      </Box>

      {/* RIGHT DESCRIPTION */}
      <Box
        sx={{
          position: {
            xs: "relative",
            md: "absolute",
          },
          right: {
            xs: "auto",
            md: "16px",
          },
          bottom: {
            xs: "auto",
            md: "26px",
          },
          mt: {
            xs: "15px !important",
            md: "0px !important",
          },
          px: "0px !important",
          pb: "0px !important",
          width: {
            xs: "100%",
            sm: "85%",
            md: "400px",
          },
          ml: {
            xs: "0px !important",
            md: "0px !important",
          },
          zIndex: 2,
          mb: {
            xs: "0px !important",
            md: "30px !important",
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 300,
            fontStyle: "normal",
            fontSize: {
              xs: "14px",
              sm: "17px",
              md: "20px",
            },
            lineHeight: {
              xs: "130%",
              md: "100%",
            },
            letterSpacing: "0%",
            color: "#FFFFFF",
            textAlign: "left",
          }}
        >
          Planning an event, gifting your team, or simply looking
          for the right BIXZO box?
        </Typography>
      </Box>
    </Box>
  );
}
