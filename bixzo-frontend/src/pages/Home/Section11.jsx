"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { Box, Typography, Button } from "@mui/material";
import { useHomeSections } from "./HomePage";
import { useRouter } from "next/navigation";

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

const imageReveal = {
  hidden: { opacity: 0, scale: 0.94, x: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Section11() {
  const { getSectionByOrder } = useHomeSections();
  const router = useRouter();

  const sectionData = getSectionByOrder(5);

  const headingText =
    sectionData?.content?.heading || "LET’S CREATE\nSOMETHING DELICIOUS.";
  const subheadingText =
    sectionData?.content?.subheading ||
    "Planning an event, gifting your team, or simply looking for the right BIXZO box?";

  const boxImage = useMemo(() => {
    const activeImages = (sectionData?.images || [])
      .filter((img) => img.is_active && img.image_url)
      .sort((a, b) => a.display_order - b.display_order);

    return activeImages[0]?.image_url || "/snack.svg";
  }, [sectionData]);

  return (
    <Box
      component="section"
      sx={{
        width: "100% !important",
        minHeight: {
          xs: "auto",
          md: "540px",
          lg: "580px",
        },
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundColor: "#FBEFDF !important",
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
        alignItems: "center",
        justifyContent: "space-between",
        px: {
          xs: "20px !important",
          sm: "35px !important",


        },
        py: {
          xs: "42px !important",
          md: "56px !important",
        },
        gap: {
          xs: "36px",
          md: "24px",
        },
      }}
    >
      {/* Right-Side Circular Arc Background */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          width: {
            xs: "420px",
            sm: "580px",
            md: "760px",
            lg: "892px",
          },
          height: {
            xs: "420px",
            sm: "580px",
            md: "760px",
            lg: "892px",
          },
          borderRadius: "50%",
          backgroundColor: "#FFDAA8",
          border: "0.5px solid #D7B791",
          opacity: 1,
          transform: "rotate(0deg)",
          top: {
            xs: "auto",
            md: "-160px",
            lg: "-203px",
          },
          bottom: {
            xs: "-160px",
            md: "auto",
          },
          left: {
            xs: "50%",
            md: "auto",
            xl: "1009px",
          },
          right: {
            xs: "auto",
            md: "-320px",
            lg: "-380px",
            xl: "auto",
          },
          marginLeft: {
            xs: "-210px",
            sm: "-290px",
            md: "0px",
          },
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Left Side: Content */}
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
          flex: "1 1 55%",
          maxWidth: "700px",
          width: "100%",
        }}
      >
        <motion.div
          variants={lineReveal}
          style={{
            width: "44.5px",
            height: "4px",
            minHeight: "4px",
            backgroundColor: "#4F1524",
            transformOrigin: "left center",
            marginBottom: "10px",
          }}
        />

        <motion.div variants={fadeUpItem} style={{ width: "100%" }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: "'Cormorant Garamond', Georgia, serif !important",
              fontWeight: "500 !important",
              fontStyle: "normal !important",
              fontSize: {
                xs: "28px !important",
                sm: "36px !important",
                md: "44px !important",
                lg: "54px !important",
              },
              lineHeight: "108% !important",
              letterSpacing: "0% !important",
              color: "#000000 !important",
              textTransform: "uppercase !important",
              whiteSpace: "pre-line",
              maxWidth: {
                xs: "100%",
                md: "700px",
              },
              width: "100% !important",
              mb: "12px !important",
            }}
          >
            {headingText}
          </Typography>
        </motion.div>

        <motion.div variants={fadeUpItem} style={{ width: "100%" }}>
          <Typography
            sx={{
              fontFamily: "'Source Serif 4', Georgia, serif !important",
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              fontSize: {
                xs: "13px !important",
                sm: "14px !important",
                md: "15px !important",
              },
              lineHeight: "140% !important",
              letterSpacing: "0% !important",
              color: "#5A5149 !important",
              width: "100% !important",
              mb: "22px !important",
            }}
          >
            {subheadingText}
          </Typography>
        </motion.div>

        <motion.div variants={fadeUpItem} style={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex !important",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "center !important",
              gap: "14px !important",
              width: "100% !important",
              mt: "8px !important",
            }}
          >
            {/* Get In Touch */}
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
                onClick={() => router.push("/contact")}
                endIcon={
                  <Box
                    className="btn-arrow-circle"
                    sx={{
                      width: "24px !important",
                      height: "24px !important",
                      minWidth: "24px !important",
                      borderRadius: "50% !important",
                      backgroundColor: "#F9EBD9 !important",
                      display: "flex !important",
                      alignItems: "center !important",
                      justifyContent: "center !important",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
                    sm: "280px !important",
                    lg: "311px !important",
                  },
                  maxWidth: "311px !important",
                  minWidth: "0 !important",
                  height: "54px !important",
                  minHeight: "54px !important",
                  borderRadius: "44px !important",
                  backgroundColor: "#4F1524 !important",
                  color: "#FFFFFF !important",
                  fontFamily: "'Cormorant Garamond', Georgia, serif !important",
                  fontWeight: "400 !important",
                  fontSize: "15px !important",
                  fontStyle: "normal !important",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  textTransform: "none !important",
                  boxShadow: "none !important",
                  justifyContent: "flex-start !important",
                  textAlign: "left !important",
                  px: "26px !important",
                  cursor: "pointer",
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
                    right: "14px !important",
                    top: "50% !important",
                    transform: "translateY(-50%) !important",
                    margin: "0 !important",
                  },
                }}
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Enquire For Bulk Orders */}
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
                onClick={() => router.push("/enquiry")}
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
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
                    sm: "280px !important",
                    lg: "311px !important",
                  },
                  maxWidth: "311px !important",
                  minWidth: "0 !important",
                  height: "54px !important",
                  minHeight: "54px !important",
                  borderRadius: "44px !important",
                  border: "1px solid #A99B8C !important",
                  color: "#4F1524 !important",
                  fontFamily: "'Cormorant Garamond', Georgia, serif !important",
                  fontWeight: "400 !important",
                  fontSize: "15px !important",
                  fontStyle: "normal !important",
                  lineHeight: "100% !important",
                  letterSpacing: "0% !important",
                  textTransform: "none !important",
                  backgroundColor: "transparent !important",
                  backgroundImage: "none !important",
                  justifyContent: "flex-start !important",
                  textAlign: "left !important",
                  px: "26px !important",
                  cursor: "pointer",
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

      {/* Right Side: Transparent Product Box Image over the Arc */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: "1 1 45%",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Box
            component="img"
            src={boxImage}
            alt="BIXZO curated hexagonal snack box"
            sx={{
              width: {
                md: "430px",
                lg: "500px",
              },
              maxWidth: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
              backgroundColor: "transparent !important",
              filter: "drop-shadow(0px 18px 32px rgba(53, 0, 6, 0.14))",
            }}
          />
        </motion.div>
      </Box>
    </Box>
  );
}