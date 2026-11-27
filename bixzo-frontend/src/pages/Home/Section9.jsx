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
          xs: "34px !important",
          sm: "42px !important",
          md: "50px !important",
          lg: "56px !important",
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
            maxWidth: "1060px",
            mx: "auto !important",
            textAlign: "center",
            mb: {
              xs: "24px !important",
              sm: "32px !important",
              md: "40px !important",
              lg: "46px !important",
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "24px !important",
                sm: "32px !important",
                md: "36px !important",
                lg: "38px !important",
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
                xs: "13px !important",
                sm: "14px !important",
                md: "14.5px !important",
                lg: "15px !important",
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
            maxWidth: "1060px",
            mx: "auto !important",
            pb: {
              xs: "0px !important",
              md: "26px !important",
              lg: "32px !important",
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
                          ? "translateY(-18px) rotate(0deg)"
                          : "translateY(16px) rotate(0deg)",
                      lg:
                        index === 1
                          ? "translateY(-22px) rotate(0deg)"
                          : "translateY(18px) rotate(0deg)",
                    },
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      sm: "340px",
                      md: "340px",
                    },
                    height: {
                      xs: "auto",
                      md: "330px",
                    },
                    minHeight: {
                      xs: "270px",
                      md: "330px",
                    },
                    opacity: 1,
                    borderRadius: "18px",
                    boxSizing: "border-box",
                    p: {
                      xs: "20px !important",
                      sm: "22px !important",
                      md: "24px !important",
                      lg: "26px !important",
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
                        xs: "translateY(-6px)",
                        md:
                          index === 1
                            ? "translateY(-24px) rotate(0deg)"
                            : "translateY(10px) rotate(0deg)",
                        lg:
                          index === 1
                            ? "translateY(-28px) rotate(0deg)"
                            : "translateY(12px) rotate(0deg)",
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
                          xs: "32px",
                          sm: "34px",
                          md: "38px",
                          lg: "40px",
                        },
                        fontWeight: 700,
                        lineHeight: 0.8,
                        height: {
                          xs: "26px",
                          md: "30px",
                          lg: "32px",
                        },
                        color: item.variant === "dark" ? "#FFFFFF" : "#000000",
                        mb: {
                          xs: "10px !important",
                          md: "14px !important",
                          lg: "16px !important",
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
                          xs: "14px !important",
                          sm: "15px !important",
                          md: "15.5px !important",
                          lg: "22px !important",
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
                          xs: "16px !important",
                          md: "20px !important",
                        },
                        mb: {
                          xs: "10px !important",
                          md: "12px !important",
                        },
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "14px !important",
                          sm: "14.5px !important",
                          md: "15px !important",
                          lg: "16px !important",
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