"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
} from "@mui/material";

const occasions = [
  {
    title: "OFFICE MEETINGS",
    enquiryType: "Office Meetings",
    description: "Fresh snacks for better meetings.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&auto=format&fit=crop",
  },
  {
    title: "CORPORATE EVENTS",
    enquiryType: "Corporate Events",
    description: "Impress guests with thoughtful gifting.",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700&auto=format&fit=crop",
  },
  {
    title: "BIRTHDAY CELEBRATIONS",
    enquiryType: "Birthday Celebrations",
    description: "Make the moment a little sweeter.",
    image:
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "KIDS PARTIES",
    enquiryType: "Kids Parties",
    description: "Little boxes. Big smiles.",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&auto=format&fit=crop",
  },
  {
    title: "FESTIVALS",
    enquiryType: "Festivals",
    description: "Celebrate. Share. Unbox.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&auto=format&fit=crop",
  },
];

export default function OccasionsContent({ onConnectClick }) {
  const handleConnectClick = (occasionType) => {
    if (typeof onConnectClick === "function") {
      onConnectClick(occasionType);
      return;
    }

    const enquiryEl = document.getElementById("occasion-enquiry-form");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        py: {
          xs: "35px !important",
          sm: "45px !important",
          md: "55px !important",
        },
        paddingLeft: {
          xs: "16px !important",
          sm: "24px !important",
          md: "32px !important",
        },
        paddingRight: {
          xs: "16px !important",
          sm: "24px !important",
          md: "38px !important",
        },

        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: "0 !important",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            px: { xs: "8px", sm: 0 },
            mb: {
              xs: "25px !important",
              md: "35px !important",
            },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "26px",
                sm: "34px",
                md: "40px",
                lg: "54px",
              },
              color: "#350006",
              fontWeight: "400 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textAlign: "center",
              textTransform: "uppercase",
              mb: "8px !important",
            }}
          >
            MAKE EVERY OCCASION SPECIAL
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "12.5px",
                sm: "13.5px",
                md: "14px",
              },
              color: "#000000",
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              lineHeight: "140% !important",
              letterSpacing: "0% !important",
              textAlign: "center",
              mx: "auto",
            }}
          >
            Gift delicious food experiences to your loved ones and make every
            occasion extra special.
          </Typography>
        </Box>

        <Grid
          container
          rowSpacing={{
            xs: 2,
            sm: 1.5,
            md: 1.5,
          }}
          columnSpacing={{
            xs: 2,
            sm: 1.5,
            md: 1.5,
          }}
          sx={{
            pb: {
              xs: 2,
              sm: 1.5,
              md: 1.5,
            },
            paddingLeft: {
              xs: "5px !important",
              
              md: "5px !important",
            },
            paddingRight: {
              xs: "5px !important",
              
              md: "5px !important",
            },
          }}
        >
          {occasions.map((occasion) => (
            <Grid
              key={occasion.title}
              size={{ xs: 12, sm: 6, md: 3 }}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", sm: "330px" },
                  height: { xs: "340px", sm: "360px", md: "380px" },
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "12px",
                  backgroundColor: "#350006",
                  boxShadow: "0px 4px 35px 0px #CCCCCC40",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",

                  "&:hover .occasion-image": {
                    transform: "scale(1.06)",
                  },

                  "&:hover .occasion-overlay": {
                    backgroundColor: "rgba(0,0,0,0.55)",
                  },

                  "&:hover .occasion-content": {
                    transform: "translate(-50%, -95px)",
                  },

                  "&:hover .occasion-button": {
                    backgroundColor: "#F1F1F1 !important",
                    color: "#350006 !important",
                    borderColor: "#F1F1F1 !important",
                  },

                  "&:hover .occasion-button-icon": {
                    backgroundColor: "#350006 !important",
                    color: "#FFFFFF !important",
                    transform: "rotate(-45deg)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={occasion.image}
                  alt={occasion.title}
                  className="occasion-image"
                  loading="lazy"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.5s ease",
                    zIndex: 0,
                  }}
                />

                <Box
                  className="occasion-overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.05) 100%)",
                    transition: "background-color 0.35s ease",
                    zIndex: 1,
                  }}
                />

                <Box
                  className="occasion-content"
                  sx={{
                    position: "absolute",
                    left: "50%",
                    bottom: "16px",
                    transform: "translate(-50%, 0)",
                    width: "90%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    zIndex: 2,
                    opacity: 1,
                    visibility: "visible",
                    transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <Typography
                    className="occasion-title"
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontSize: {
                        xs: "15px",
                        sm: "16px",
                        md: "17px",
                      },
                      fontWeight: "400 !important",
                      fontStyle: "normal !important",
                      color: "#FFFFFF !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      textTransform: "uppercase",
                      mb: "8px !important",
                    }}
                  >
                    {occasion.title}
                  </Typography>

                  <Typography
                    className="occasion-description"
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: {
                        xs: "12.5px",
                        sm: "13px",
                        md: "13.5px",
                      },
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      color: "rgba(255,255,255,0.85) !important",
                      lineHeight: "110% !important",
                      letterSpacing: "0% !important",
                      mb: "16px !important",
                    }}
                  >
                    {occasion.description}
                  </Typography>

                  <Button
                    type="button"
                    onClick={() => handleConnectClick(occasion.enquiryType)}
                    className="occasion-button"
                    variant="outlined"
                    sx={{
                      width: "100%",
                      maxWidth: "297px",
                      minWidth: 0,
                      height: {
                        xs: "40px",
                        md: "42px",
                      },
                      minHeight: {
                        xs: "40px",
                        md: "42px",
                      },
                      borderRadius: "44px",
                      border: "0.5px solid #FFFFFF !important",
                      backgroundColor: "transparent !important",
                      color: "#FFFFFF !important",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: "14px !important",
                      textTransform: "none",
                      fontFamily: "Delight, sans-serif !important",
                      fontSize: {
                        xs: "12.5px",
                        md: "13px",
                      },
                      fontWeight: "400 !important",
                      textDecoration: "none !important",
                      opacity: "1 !important",
                      visibility: "visible !important",
                      transition:
                        "background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease",

                      "&:hover": {
                        backgroundColor: "#F1F1F1 !important",
                        color: "#350006 !important",
                        borderColor: "#F1F1F1 !important",
                      },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        color: "inherit !important",
                        lineHeight: 1,
                      }}
                    >
                      Connect with us
                    </Box>

                    <Box
                      component="span"
                      className="occasion-button-icon"
                      sx={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        backgroundColor: "#850015",
                        color: "#FFFFFF !important",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                        lineHeight: 1,
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                      }}
                    >
                      →
                    </Box>
                  </Button>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}