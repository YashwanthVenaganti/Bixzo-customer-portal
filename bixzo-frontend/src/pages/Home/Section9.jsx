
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
        width: "100%",
        minHeight: { xs: "auto", md: "570px" },
        backgroundColor: "#FFFFFF",
        backgroundImage: "url('/section9-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        boxSizing: "border-box",
        py: {
          xs: "40px !important",
          sm: "55px !important",
          md: "75px !important",
        },
        px: {
          xs: "16px !important",
          sm: "25px !important",
          md: "4% !important",
        },
      }}
    >
      <Grid
        container
        direction="column"
        alignItems="center"
        sx={{
          width: "100%",
          maxWidth: "1200px",
          mx: "auto !important",
        }}
      >
        {/* Heading */}
        <Grid
          size={12}
          container
          direction="column"
          alignItems="center"
          sx={{
            textAlign: "center",
            mb: {
              xs: "25px !important",
              sm: "35px !important",
              md: "42px !important",
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "Alga, serif !important",
              fontSize: {
                xs: "34px !important",
                sm: "48px !important",
                md: "64px !important",
              },
              fontWeight: "400 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textAlign: "center !important",
              textTransform: "uppercase !important",
              color: "#550011 !important",
              width: "100%",
            }}
          >
            BOXES PEOPLE TALK ABOUT.
          </Typography>

          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif !important",
              fontSize: {
                xs: "13px !important",
                sm: "16px !important",
                md: "20px !important",
              },
              fontWeight: "400 !important",
              fontStyle: "normal !important",
              lineHeight: "120% !important",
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

        {/* Testimonial Cards */}
        <Grid
          container
          spacing={{
            xs: 2.5,
            sm: 3,
            md: 3.5,
          }}
          alignItems="center"
          justifyContent="center"
          sx={{
            width: "100%",
            flexWrap: {
              xs: "wrap",
              md: "nowrap",
            },
            mt: {
              xs: "15px !important",
              sm: "30px !important",
              md: "100px !important",
            },
            p: {
              xs: "0px !important",
              sm: "20px !important",
              md: "64px !important",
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
                  top: {
                    xs: "0px",
                    md: index === 1 ? "-32px" : "32px",
                  },
                  width: "100%",
                  maxWidth: {
                    xs: "100%",
                    sm: "380px",
                    md: "380px",
                  },
                  minHeight: {
                    xs: "auto",
                    sm: "auto",
                    md: "300px",
                  },
                  boxSizing: "border-box",
                  borderRadius: {
                    xs: "16px",
                    sm: "20px",
                    md: "27px",
                  },
                  p: {
                    xs: "20px !important",
                    sm: "25px !important",
                    md: "20px !important",
                  },
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor:
                    item.variant === "dark"
                      ? "#550011"
                      : item.variant === "light"
                        ? "#F5F5F1"
                        : "rgba(255,255,255,0.55)",
                  border:
                    item.variant === "outlined"
                      ? "0.7px solid #D5D5D5"
                      : "none",
                  color:
                    item.variant === "dark" ? "#FFFFFF" : "#550011",
                }}
              >
                {/* Quote Icon */}
                <Typography
                  component="div"
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontSize: {
                      xs: "48px",
                      md: "66px",
                    },
                    fontWeight: "bold",
                    lineHeight: {
                      xs: "42px",
                      md: "55px",
                    },
                    height: {
                      xs: "42px",
                      md: "55px",
                    },
                    color:
                      item.variant === "dark"
                        ? "#FFFFFF"
                        : item.variant === "outlined"
                          ? "#000000"
                          : "#550011",
                    mb: {
                      xs: "10px !important",
                      md: "15px !important",
                    },
                  }}
                >
                  “
                </Typography>

                {/* Quote */}
                <Typography
                  sx={{
                    fontFamily: "Alga, serif !important",
                    fontSize: {
                      xs: "19px !important",
                      sm: "21px !important",
                      md: "24px !important",
                    },
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    lineHeight: "110% !important",
                    letterSpacing: "0% !important",
                    color:
                      item.variant === "dark"
                        ? "#FFFFFF"
                        : "#3A3030",
                    minHeight: {
                      xs: "auto",
                      md: "96px",
                    },
                  }}
                >
                  “ {item.quote} ”
                </Typography>

                {/* Divider */}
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
                      md: "18px !important",
                    },
                    mb: {
                      xs: "16px !important",
                      md: "18px !important",
                    },
                  }}
                />

                {/* Name */}
                <Typography
                  sx={{
                    fontFamily: "Alga, serif !important",
                    fontSize: {
                      xs: "20px !important",
                      md: "24px !important",
                    },
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    color:
                      item.variant === "dark"
                        ? "#FFFFFF"
                        : "#3A3030",
                    mb: "7px !important",
                  }}
                >
                  {item.name}
                </Typography>

                {/* Role */}
                <Typography
                  sx={{
                    fontFamily: "Montserrat, sans-serif !important",
                    fontSize: {
                      xs: "12px !important",
                      sm: "14px !important",
                      md: "16px !important",
                    },
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    lineHeight: "120% !important",
                    letterSpacing: "0% !important",
                    color:
                      item.variant === "dark"
                        ? "#FFFFFF"
                        : "#3A3030",
                  }}
                >
                  {item.role}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
}
