import { Box, Grid, Typography } from "@mui/material";

const testimonials = [
  {
    quote:
      "We ordered 120 Office Picks for our quarterly town hall. The boxes looked like gifts, not catering. Three teams asked where they came from.",
    name: "Ananya Rao",
    role: "People Operations · Tech Company, Bengaluru",
    variant: "dark",
  },
  {
    quote:
      "The Little Joy boxes were the hit of the party. Parents messaged me afterwards about the packaging. The kids just cared about the gummies.",
    name: "Rohan Mehta",
    role: "Father of Two · Birthday Return Gifts",
    variant: "light",
  },
  {
    quote:
      "The Celebration Box did exactly what we needed for clients: it felt festive and expensive without being loud. Delivery was on time to the hour.",
    name: "Priya Krishnan",
    role: "Events Lead · Diwali Client Gifting",
    variant: "outlined",
  },
];

export default function Section9() {
  return (
    <Box
      sx={{
        width: "100% !important",
        minHeight: {
          xs: "auto !important",
          lg: "100vh !important",
        },
        "@supports (min-height: 100svh)": {
          minHeight: {
            xs: "auto !important",
            lg: "100svh !important",
          },
        },
        display: "flex",
        alignItems: "center",

        background: "#FFFFFF !important",
        backgroundColor: "#FFFF !important",
        backgroundImage: "none !important",
        WebkitBackgroundSize: "cover",
        WebkitBackgroundPosition: "center center",

        boxSizing: "border-box !important",
        overflow: "hidden",

        py: {
          xs: "48px !important",
          sm: "60px !important",
          md: "75px !important",
          lg: "80px !important",
        },
        px: {
          xs: "16px !important",
          sm: "28px !important",
          md: "3.5% !important",
          lg: "4% !important",
        },
      }}
    >
      <Grid
        container
        direction="column"
        alignItems="center"
        sx={{
          width: "100% !important",
          maxWidth: "1360px !important",
          mx: "auto !important",
        }}
      >

        <Grid
          size={12}
          container
          direction="column"
          alignItems="center"
          sx={{
            textAlign: "center",
            mb: {
              xs: "28px !important",
              sm: "36px !important",
              md: "48px !important",
              lg: "56px !important",
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "34px !important",
                sm: "48px !important",
                md: "56px !important",
                lg: "64px !important",
              },
              fontWeight: "500 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textAlign: "center !important",
              textTransform: "uppercase !important",
              color: "#550011 !important",
              width: "100% !important",
            }}
          >
            BOXES PEOPLE TALK ABOUT.
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "16px !important",
                sm: "18px !important",
                md: "20px !important",
                lg: "20px !important",
              },
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              color: "#292323 !important",
              textAlign: "center !important",
              mt: {
                xs: "10px !important",
                md: "12px !important",
              },
              px: {
                xs: "8px !important",
                md: "0px !important",
              },
            }}
          >
            Real moments. Real smiles. Real BIXZO experiences.
          </Typography>
        </Grid>


        <Grid
          container
          spacing={{
            xs: 1.5,
            sm: 2,
            md: 0,
            lg: 0,
          }}
          alignItems="stretch"
          justifyContent="center"
          sx={{
            width: "100% !important",
            flexWrap: {
              xs: "wrap",
              md: "nowrap",
            },
            py: {
              xs: "0px !important",
              md: "18px !important",
              lg: "24px !important",
            },
            px: {
              xs: "0px !important",
              sm: "6px !important",
              md: "0px !important",
            },
            columnGap: {
              xs: "0px !important",
              md: "0px !important",
              lg: "0px !important",
            },
            rowGap: {
              xs: "8px !important",
              sm: "6px !important",
            },
            boxSizing: "border-box",
          }}
        >
          {testimonials.map((item, index) => (
            <Grid
              key={item.name}
              size={{
                xs: 12,
                sm: 10,
                md: 4,
              }}
              sx={{
                minWidth: 0,
                display: "flex",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  transform: {
                    xs: "none",
                    md:
                      index === 1
                        ? "translateY(-22px)"
                        : "translateY(22px)",
                    lg:
                      index === 1
                        ? "translateY(-32px)"
                        : "translateY(32px)",
                  },
                  width: "100%",
                  maxWidth: {
                    xs: "100%",
                    sm: "460px",
                    md: "380px",
                  },
                  minHeight: {
                    xs: "auto",
                    md: "320px",
                    lg: "340px",
                  },
                  boxSizing: "border-box",
                  borderRadius: {
                    xs: "18px",
                    sm: "22px",
                    md: "24px",
                    lg: "27px",
                  },
                  p: {
                    xs: "22px !important",
                    sm: "26px !important",
                    md: "22px !important",
                    lg: "24px !important",
                  },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backgroundColor:
                    item.variant === "dark"
                      ? "#550011"
                      : item.variant === "light"
                        ? "#F5F5F1"
                        : "rgba(255,255,255,0.55)",
                  backdropFilter:
                    item.variant === "outlined"
                      ? "blur(6px)"
                      : "none",
                  border:
                    item.variant === "outlined"
                      ? "0.7px solid #D5D5D5"
                      : "none",
                  color:
                    item.variant === "dark" ? "#FFFFFF" : "#550011",
                }}
              >
                <Box>
                  {/* Quote Icon */}
                  <Typography
                    component="div"
                    sx={{
                      fontFamily: "Georgia, serif",
                      fontSize: {
                        xs: "48px",
                        sm: "56px",
                        md: "58px",
                        lg: "66px",
                      },
                      fontWeight: "bold",
                      lineHeight: {
                        xs: "40px",
                        md: "48px",
                        lg: "55px",
                      },
                      height: {
                        xs: "40px",
                        md: "48px",
                        lg: "55px",
                      },
                      color:
                        item.variant === "dark"
                          ? "#FFFFFF"
                          : item.variant === "outlined"
                            ? "#000000"
                            : "#550011",
                      mb: {
                        xs: "10px !important",
                        md: "12px !important",
                        lg: "15px !important",
                      },
                    }}
                  >
                    “
                  </Typography>


                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontSize: {
                        xs: "19px !important",
                        sm: "21px !important",
                        md: "22px !important",
                        lg: "24px !important",
                      },
                      fontWeight: "400 !important",
                      fontStyle: "normal !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      color:
                        item.variant === "dark"
                          ? "#FFFFFF !important"
                          : "#550011 !important",
                    }}
                  >
                    “ {item.quote} ”
                  </Typography>
                </Box>

                <Box sx={{ width: "100%" }}>

                  <Box
                    sx={{
                      width: "100%",
                      height: "1px",
                      flexShrink: 0,
                      backgroundColor:
                        item.variant === "dark"
                          ? "rgba(255,255,255,0.4)"
                          : item.variant === "light"
                            ? "rgba(85,0,17,0.35)"
                            : "#A8A8A8",
                      mt: {
                        xs: "18px !important",
                        md: "20px !important",
                      },
                      mb: {
                        xs: "14px !important",
                        md: "16px !important",
                      },
                    }}
                  />


                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontSize: {
                        xs: "20px !important",
                        sm: "22px !important",
                        md: "22px !important",
                        lg: "24px !important",
                      },
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      color:
                        item.variant === "dark"
                          ? "#FFFFFF !important"
                          : "#550011 !important",
                      mb: "6px !important",
                    }}
                  >
                    {item.name}
                  </Typography>


                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: {
                        xs: "12px !important",
                        sm: "14px !important",
                        md: "14px !important",
                        lg: "16px !important",
                      },
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      color:
                        item.variant === "dark"
                          ? "#FFFFFF !important"
                          : "#550011 !important",
                    }}
                  >
                    {item.role}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
}