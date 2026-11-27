"use client";

import { motion } from "motion/react";
import { Box, Typography, Button } from "@mui/material";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const lineReveal = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Section11() {
  return (
    <Box
      component="section"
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
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        {/* TOP ACCENT BAR */}
        <motion.div
          variants={lineReveal}
          style={{
            width: "44.5px",
            height: "4px",
            minHeight: "4px",
            backgroundColor: "#4F1524",
            transformOrigin: "left center",
            marginBottom: "6px",
          }}
        />

        {/* HEADING */}
        <motion.div variants={fadeUpItem}>
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontWeight: "500 !important",
              fontStyle: "normal !important",
              fontSize: {
                xs: "26px !important",
                sm: "32px !important",
                md: "38px !important",
                lg: "38px !important",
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
        </motion.div>

        {/* SUBTITLE */}
        <motion.div variants={fadeUpItem}>
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              fontSize: {
                xs: "12.5px !important",
                sm: "13.5px !important",
                md: "14px !important",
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
        </motion.div>

        {/* CTA BUTTONS */}
        <motion.div
          variants={fadeUpItem}
          style={{ width: "100%" }}
        >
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
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{
                width: "100%",
                maxWidth: "311px",
              }}
            >
              <Button
                variant="contained"
                endIcon={
                  <Box
                    className="btn-arrow-circle"
                    sx={{
                      width: "22px !important",
                      height: "22px !important",
                      minWidth: "22px !important",
                      borderRadius: "50% !important",
                      backgroundColor: "#F9EBD9 !important",
                      display: "flex !important",
                      alignItems: "center !important",
                      justifyContent: "center !important",
                      transition: "transform 0.3s ease",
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
                  fontSize: "14.5px !important",
                  fontStyle: "normal !important",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  textTransform: "none !important",
                  boxShadow: "none !important",
                  justifyContent: "flex-start !important",
                  textAlign: "left !important",
                  px: "24px !important",
                  transition: "background-color 0.3s ease, box-shadow 0.3s ease",

                  "&:hover": {
                    backgroundColor: "#6D2638 !important",
                    boxShadow: "0 8px 20px rgba(79, 21, 36, 0.22) !important",
                    "& .btn-arrow-circle": {
                      transform: "translateX(3px)",
                    },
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
            </motion.div>

            {/* ENQUIRE FOR BULK ORDERS */}
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{
                width: "100%",
                maxWidth: "311px",
              }}
            >
              <Button
                variant="outlined"
                endIcon={
                  <Box
                    className="btn-outline-arrow"
                    sx={{
                      display: "flex !important",
                      alignItems: "center !important",
                      justifyContent: "center !important",
                      transition: "transform 0.3s ease",
                      "& svg path": {
                        transition: "stroke 0.3s ease",
                      },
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
                  fontSize: "14.5px !important",
                  fontStyle: "normal !important",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  textTransform: "none !important",
                  backgroundColor: "transparent !important",
                  backgroundImage: "none !important",
                  justifyContent: "flex-start !important",
                  textAlign: "left !important",
                  px: "24px !important",
                  transition:
                    "border-color 0.3s ease, background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",

                  "&&:hover": {
                    border: "1px solid #4F1524 !important",
                    backgroundColor: "#4F1524 !important",
                    backgroundImage: "none !important",
                    color: "#FFFFFF !important",
                    boxShadow: "0 6px 16px rgba(79, 21, 36, 0.22) !important",
                    "& .btn-outline-arrow": {
                      transform: "translateX(4px)",
                      "& svg path": {
                        stroke: "#FFFFFF",
                      },
                    },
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
            </motion.div>
          </Box>
        </motion.div>
      </motion.div>
    </Box>
  );
}