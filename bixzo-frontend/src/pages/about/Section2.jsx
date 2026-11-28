"use client";

import { Box, Grid, Typography } from "@mui/material";
import { HeartHandshake, PartyPopper, Package, Crop } from "lucide-react";

const differenceItems = [
  {
    title: "CURATED WITH CARE",
    description: "Thoughtfully selected snacks, made for every kind of moment.",
    icon: "/curated.svg",
    IconComponent: HeartHandshake,
    dark: true,
    size: 7,
  },
  {
    title: "MADE FOR EVERY OCCASION",
    description: "From everyday snacking to celebrations, gifting and events.",
    icon: "/occasion.svg",
    IconComponent: PartyPopper,
    dark: false,
    size: 5,
  },
  {
    title: "PACKED TO IMPRESS",
    description: "Beautifully presented, right down to the last detail.",
    icon: "/packed.svg",
    IconComponent: Package,
    dark: false,
    size: 7,
  },
  {
    title: "EASY TO CUSTOMIZE",
    description: "Create your own combination with MIXZO.",
    icon: "/customize.svg",
    IconComponent: Crop,
    dark: true,
    size: 5,
  },
];

const BixzoDifference = () => {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "#FDF6F0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: {
          xs: "52px !important",
          sm: "64px !important",
          md: "100px !important",
        },
        boxSizing: "border-box",
      }}
    >
      {/* MAIN CONTENT */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1150px",
          mx: "auto",
          my: "0px !important",
          py: "0px !important",
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "24px !important",
          },
          boxSizing: "border-box",
        }}
      >
        {/* SECTION HEADING */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            mb: {
              xs: "28px !important",
              sm: "36px !important",
              md: "42px !important",
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "28px",
                sm: "36px",
                md: "42px",
                lg: "50px",
              },
              fontWeight: 400,
              color: "#1C1416",
              lineHeight: "105%",
              letterSpacing: "0.02em",
              textAlign: "center",
              textTransform: "uppercase",
              mt: "0px !important",
            }}
          >
            THE BIXZO DIFFERENCE
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "13px",
                sm: "14px",
                md: "15px",
              },
              fontWeight: 300,
              color: "#3A3032",
              lineHeight: "145%",
              letterSpacing: "0%",
              textAlign: "center",
              maxWidth: {
                xs: "100%",
                md: "470px",
              },
              mx: "auto",
              mt: "12px !important",
              mb: "0px !important",
            }}
          >
            Discover what sets BIXZO apart with quality, convenience, and a
            commitment to making every food experience better.
          </Typography>
        </Box>

        {/* DIFFERENCE CARDS */}
        <Grid container spacing={{ xs: 2, md: 2.5 }}>
          {differenceItems.map((item) => {
            const Icon = item.IconComponent;

            return (
              <Grid
                key={item.title}
                size={{
                  xs: 12,
                  sm: item.size,
                  md: item.size,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: {
                      xs: "auto",
                      sm: "150px",
                      md: "156px",
                    },
                    minHeight: {
                      xs: "126px",
                      sm: "150px",
                      md: "156px",
                    },
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    gap: {
                      xs: "16px",
                      sm: "20px",
                      md: "24px",
                    },
                    px: {
                      xs: "20px !important",
                      sm: "24px !important",
                      md: "30px !important",
                    },
                    py: {
                      xs: "20px !important",
                      sm: "0px !important",
                    },
                    borderRadius: "24px",
                    backgroundColor: item.dark ? "#5C1628" : "#FFFFFF",
                    border: item.dark
                      ? "1px solid #5C1628"
                      : "1px solid rgba(92, 22, 40, 0.25)",
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease",

                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: "0px 12px 28px rgba(92, 22, 40, 0.12)",
                    },
                  }}
                >
                  {/* CIRCULAR ICON BADGE */}
                  <Box
                    sx={{
                      width: {
                        xs: "48px",
                        md: "56px",
                      },
                      height: {
                        xs: "48px",
                        md: "56px",
                      },
                      minWidth: {
                        xs: "48px",
                        md: "56px",
                      },
                      borderRadius: "50%",
                      backgroundColor: item.dark ? "#FDF6F0" : "#5C1628",
                      color: item.dark ? "#5C1628" : "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} strokeWidth={1.6} />
                  </Box>

                  {/* CARD TEXT */}
                  <Box
                    sx={{
                      minWidth: 0,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      textAlign: "left",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "16px",
                          sm: "18px",
                          md: "20px",
                        },
                        fontWeight: 400,
                        color: item.dark ? "#FFFFFF" : "#241719",
                        lineHeight: "115%",
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "'Source Serif 4', serif !important",
                        fontSize: {
                          xs: "12.5px",
                          sm: "13.5px",
                          md: "14px",
                        },
                        fontWeight: 300,
                        color: item.dark
                          ? "rgba(255, 255, 255, 0.82)"
                          : "#4A4042",
                        lineHeight: "140%",
                        letterSpacing: "0%",
                        mt: "8px !important",
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
};

export default BixzoDifference;