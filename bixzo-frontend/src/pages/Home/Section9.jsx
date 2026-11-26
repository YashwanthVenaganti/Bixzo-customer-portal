"use client";

import { motion } from "motion/react";
import { Box, Grid, Typography } from "@mui/material";

const testimonials = [
  {
    quote:
      "We ordered 120 Office Picks for our quarterly town hall. The boxes looked like gifts, not catering. Three teams asked where they came from",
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

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Section9() {
  return (
    <Box
      component="section"
      sx={{
        width: "100% !important",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#FFFFFF !important",
        backgroundImage: "none !important",
        boxSizing: "border-box !important",
        overflow: "hidden",
        py: {
          xs: "48px !important",
          sm: "60px !important",
          md: "70px !important",
          lg: "80px !important",
        },
        px: {
          xs: "16px !important",
          sm: "28px !important",
          md: "4% !important",
          lg: "5% !important",
        },
      }}
    >
      {/* SECTION HEADING */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{ width: "100%" }}
      >
        <Box
          sx={{
            width: "100% !important",
            maxWidth: "1280px",
            mx: "auto !important",
            textAlign: "center",
            mb: {
              xs: "36px !important",
              sm: "44px !important",
              md: "65px !important",
              lg: "75px !important",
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
                md: "58px !important",
                lg: "64px !important",
              },
              fontWeight: "500 !important",
              fontStyle: "normal !important",
              lineHeight: "105% !important",
              letterSpacing: "0% !important",
              textAlign: "center !important",
              textTransform: "uppercase !important",
              color: "#550011 !important",
              width: "100% !important",
            }}
          >
            BOXES PEOPLE TALK ABOUT
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "15px !important",
                sm: "17px !important",
                md: "18px !important",
                lg: "20px !important",
              },
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              lineHeight: "120% !important",
              letterSpacing: "0% !important",
              color: "#333333 !important",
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
        </Box>
      </motion.div>

      {/* TESTIMONIAL CARDS ROW */}
      <motion.div
        variants={gridContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        style={{ width: "100%" }}
      >
        <Grid
          container
          spacing={{
            xs: 2,
            md: 1.5,
            lg: 2,
          }}
          alignItems="stretch"
          justifyContent="center"
          sx={{
            width: "100% !important",
            maxWidth: "1280px",
            mx: "auto !important",
            pb: {
              xs: "0px !important",
              md: "45px !important",
              lg: "55px !important",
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
              <motion.div
                variants={cardItemVariants}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    transform: {
                      xs: "none",
                      md:
                        index === 1
                          ? "translateY(-32px) rotate(0deg)"
                          : "translateY(28px) rotate(0deg)",
                      lg:
                        index === 1
                          ? "translateY(-38px) rotate(0deg)"
                          : "translateY(32px) rotate(0deg)",
                    },
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      sm: "407px",
                      md: "407px",
                    },
                    height: {
                      xs: "auto",
                      md: "453px",
                    },
                    minHeight: {
                      xs: "410px",
                      md: "453px",
                    },
                    opacity: 1,
                    borderRadius: "24px",
                    boxSizing: "border-box",
                    p: {
                      xs: "26px !important",
                      sm: "28px !important",
                      md: "30px !important",
                      lg: "32px !important",
                    },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor:
                      item.variant === "dark"
                        ? "#4A121D"
                        : item.variant === "light"
                          ? "#FBF5EF"
                          : "#FFFFFF",
                    border:
                      item.variant === "outlined"
                        ? "1px solid #D9D5D2"
                        : "none",
                    color: item.variant === "dark" ? "#FFFFFF" : "#292323",
                    transition:
                      "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
                    "&:hover": {
                      transform: {
                        xs: "translateY(-8px)",
                        md:
                          index === 1
                            ? "translateY(-40px) rotate(0deg)"
                            : "translateY(20px) rotate(0deg)",
                        lg:
                          index === 1
                            ? "translateY(-46px) rotate(0deg)"
                            : "translateY(24px) rotate(0deg)",
                      },
                      boxShadow: "0px 18px 36px rgba(74, 18, 29, 0.14)",
                    },
                  }}
                >
                  {/* TOP QUOTE ICON + QUOTE TEXT */}
                  <Box>
                    <Typography
                      component="div"
                      sx={{
                        fontFamily:
                          "Georgia, 'Times New Roman', serif !important",
                        fontSize: {
                          xs: "58px",
                          sm: "64px",
                          md: "68px",
                          lg: "74px",
                        },
                        fontWeight: 700,
                        lineHeight: 0.8,
                        height: {
                          xs: "42px",
                          md: "48px",
                          lg: "52px",
                        },
                        color: item.variant === "dark" ? "#FFFFFF" : "#000000",
                        mb: {
                          xs: "18px !important",
                          md: "24px !important",
                          lg: "28px !important",
                        },
                        userSelect: "none",
                      }}
                    >
                      “
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "20px !important",
                          sm: "21px !important",
                          md: "22px !important",
                          lg: "27px !important",
                        },
                        fontWeight: "400 !important",
                        fontStyle: "normal !important",
                        lineHeight: "132% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "#F5EDE8 !important"
                            : "#292323 !important",
                      }}
                    >
                      {item.variant === "dark"
                        ? `“ ${item.quote} ”`
                        : `“${item.quote}”`}
                    </Typography>
                  </Box>

                  {/* BOTTOM DIVIDER + AUTHOR DETAILS */}
                  <Box sx={{ width: "100%" }}>
                    <Box
                      sx={{
                        width: "100%",
                        height: "1px",
                        flexShrink: 0,
                        backgroundColor:
                          item.variant === "dark"
                            ? "rgba(255, 255, 255, 0.22)"
                            : item.variant === "light"
                              ? "rgba(0, 0, 0, 0.14)"
                              : "#D8D5D2",
                        mt: {
                          xs: "28px !important",
                          md: "34px !important",
                        },
                        mb: {
                          xs: "16px !important",
                          md: "18px !important",
                        },
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "20px !important",
                          sm: "21px !important",
                          md: "22px !important",
                          lg: "23px !important",
                        },
                        fontWeight: "400 !important",
                        fontStyle: "normal !important",
                        lineHeight: "115% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "#FFFFFF !important"
                            : "#292323 !important",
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
                          sm: "13px !important",
                          md: "13px !important",
                          lg: "13.5px !important",
                        },
                        fontWeight: "300 !important",
                        fontStyle: "normal !important",
                        lineHeight: "125% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "rgba(255, 255, 255, 0.78) !important"
                            : "#4A4545 !important",
                      }}
                    >
                      {item.role}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
}