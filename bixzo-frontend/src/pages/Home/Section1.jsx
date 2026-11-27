"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const images = ["/home1.svg", "/home2.svg", "/home3.svg"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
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

export default function Section1() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        maxWidth: "100vw",
        height: {
          xs: "auto",
          sm: "auto",
          md: "calc(100svh - 80px)",
          lg: "calc(100svh - 80px)",
          xl: "calc(100svh - 80px)",
        },
        minHeight: {
          xs: "calc(100svh - 70px)",
          sm: "calc(100svh - 70px)",
          md: "calc(100svh - 80px)",
          lg: "calc(100svh - 80px)",
          xl: "calc(100svh - 80px)",
        },
        backgroundColor: "#4F1524",
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "minmax(0, 1fr)",
          md: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
          lg: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
          xl: "minmax(0, 6.5fr) minmax(0, 5.5fr)",
        },
        position: "relative",
        overflow: "hidden",
        mt: { xs: "70px !important", md: "80px !important" },
        ml: "calc(50% - 50vw) !important",
        boxSizing: "border-box",
      }}
    >
      {/* LEFT SECTION - SMOOTH CROSSFADE & KEN BURNS IMAGE SLIDER */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
            xs: "42svh",
            sm: "48svh",
            md: "100%",
            lg: "100%",
            xl: "100%",
          },
          minHeight: {
            xs: "280px",
            sm: "320px",
            md: 0,
            lg: 0,
            xl: 0,
          },
          overflow: "hidden",
          boxSizing: "border-box",
          backgroundColor: "#3D0E1B",
        }}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={images[activeImage]}
            src={images[activeImage]}
            alt={`BIXZO Snack Box ${activeImage + 1}`}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.85, ease: "easeInOut" },
              scale: { duration: 4.2, ease: "easeOut" },
            }}
            style={{
              position: "absolute",
              inset: 0,
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </AnimatePresence>

        {/* IMAGE SLIDER INDICATORS */}
        <Box
          sx={{
            position: "absolute",
            bottom: "18px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            zIndex: 2,
          }}
        >
          {images.map((image, index) => {
            const isCurrent = activeImage === index;
            return (
              <motion.div
                key={image}
                onClick={() => setActiveImage(index)}
                animate={{
                  width: isCurrent ? 20 : 6,
                  backgroundColor: isCurrent
                    ? "#FFFFFF"
                    : "rgba(255,255,255,0.55)",
                }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: "6px",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              />
            );
          })}
        </Box>
      </Box>

      {/* RIGHT SECTION - HERO CONTENT */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          height: {
            xs: "auto",
            sm: "auto",
            md: "100%",
            lg: "100%",
            xl: "100%",
          },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          textAlign: "left",
          boxSizing: "border-box",
          px: {
            xs: "25px !important",
            sm: "35px !important",
            md: "30px !important",
            lg: "48px !important",
            xl: "60px !important",
          },
          py: {
            xs: "35px !important",
            sm: "40px !important",
            md: "0px !important",
            lg: "0px !important",
            xl: "0px !important",
          },
          overflow: "hidden",
        }}
      >
        {/* BOTTOM RIGHT ROTATING DECORATIVE IMAGE */}
        <motion.img
          src="/gold.png"
          alt=""
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 24,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: "600px",
            height: "300px",
            objectFit: "contain",
            right: "-300px",
            bottom: "-100px",
            transformOrigin: "center center",
            opacity: 0.5,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* STAGGERED CONTENT CONTAINER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* TOP DECORATIVE LINE */}
          <motion.div
            variants={lineReveal}
            style={{
              width: "44.5px",
              height: 0,
              borderTop: "4px solid #D7B791",
              transformOrigin: "left center",
              marginBottom: "10px",
            }}
          />

          {/* HEADING */}
          <motion.div variants={fadeUpItem}>
            <Typography
              component="h1"
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: {
                  xs: "26px",
                  sm: "34px",
                  md: "38px",
                  lg: "54px",
                  xl: "64px",
                },
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "uppercase",
                color: "#FFFFFF",
                mb: "5px !important",
              }}
            >
              CREATE
              <br />
              HAPPINESS
              <br />
              THAT LASTS.
            </Typography>
          </motion.div>

          {/* SUBTITLE */}
          <motion.div variants={fadeUpItem}>
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif",
                fontWeight: 300,
                fontStyle: "normal",
                fontSize: "16px",
                lineHeight: "130%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                maxWidth: {
                  xs: "340px",
                  sm: "380px",
                  md: "420px",
                  lg: "460px",
                  xl: "500px",
                },
                mt: "5px !important",
                mb: {
                  xs: "35px !important",
                  sm: "45px !important",
                  md: "45px !important",
                  lg: "70px !important",
                  xl: "85px !important",
                },
              }}
            >
              Curated snack boxes made for little moments, big celebrations,
              thoughtful gifting and everything in between.
            </Typography>
          </motion.div>

          {/* CTA BUTTONS */}
          <motion.div
            variants={fadeUpItem}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "12px",
              width: "100%",
              marginTop: "20px",
            }}
          >
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}

            >
              <Button
                component={Link}
                href="/boxes"
                endIcon={
                  <Box
                    className="hero-btn-circle"
                    sx={{
                      width: "30px",
                      height: "30px",
                      minWidth: "30px",
                      borderRadius: "50%",
                      backgroundColor: "#8B001B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <ArrowForwardIcon
                      sx={{
                        fontSize: "20px",
                        color: "#FFFFFF !important",
                        transition: "transform 0.3s ease, color 0.3s ease",
                      }}
                    />
                  </Box>
                }
                sx={{
                  width: "315px !important",
                  height: "54px !important",
                  minWidth: "315px !important",
                  minHeight: "54px !important",
                  borderRadius: "44px",
                  border: "0.7px solid #F7F0E5 !important",
                  backgroundColor: "#F7F0E5 !important",
                  backgroundImage: "none !important",
                  color: "#4F1524 !important",
                  fontFamily: "Alga, serif !important",
                  fontSize: "14px !important",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "none",
                  justifyContent: "space-between",
                  padding: "0px 16px !important",
                  whiteSpace: "nowrap",
                  transition:
                    "background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",

                  "& .MuiButton-endIcon": {
                    marginLeft: "4px !important",
                    marginRight: "0px !important",
                  },

                  "&&:hover": {
                    backgroundColor: "#5C0015 !important",
                    backgroundImage: "none !important",
                    borderColor: "#D7B791 !important",
                    color: "#FFFFFF !important",
                    boxShadow: "0px 6px 18px rgba(0,0,0,0.24)",

                    "& .hero-btn-circle": {
                      backgroundColor: "#F7F0E5",
                    },

                    "& .MuiSvgIcon-root": {
                      color: "#5C0015 !important",
                      transform: "translateX(2px)",
                    },
                  },
                }}
              >
                Explore BIXZO Boxes
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <Button
                component={Link}
                href="/mixzo"
                endIcon={<ArrowForwardIcon />}
                variant="outlined"
                sx={{
                  width: "315px",
                  height: "54px",
                  minWidth: "315px",
                  minHeight: "54px",
                  borderRadius: "44px",
                  border: "0.7px solid rgba(255,255,255,0.65) !important",
                  backgroundColor: "transparent !important",
                  backgroundImage: "none !important",
                  color: "#FFFFFF !important",
                  fontFamily: "Alga, serif !important",
                  fontSize: "14px !important",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textTransform: "none",
                  justifyContent: "space-between",
                  padding: "0px 16px !important",
                  whiteSpace: "nowrap",
                  transition:
                    "background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",

                  "& .MuiButton-endIcon": {
                    marginLeft: "4px !important",
                    marginRight: "0px !important",
                    transition: "transform 0.3s ease",
                  },

                  "& .MuiSvgIcon-root": {
                    fontSize: "20px",
                    color: "#FFFFFF !important",
                    transition: "color 0.3s ease",
                  },

                  "&&:hover": {
                    border: "0.7px solid #F7F0E5 !important",
                    backgroundColor: "#F7F0E5 !important",
                    backgroundImage: "none !important",
                    color: "#4F1524 !important",
                    boxShadow: "0px 6px 18px rgba(0,0,0,0.22)",

                    "& .MuiButton-endIcon": {
                      transform: "translateX(4px)",
                    },

                    "& .MuiSvgIcon-root": {
                      color: "#4F1524 !important",
                    },
                  },
                }}
              >
                Build Your Own Box
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
}